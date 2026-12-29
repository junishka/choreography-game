# The score for Inward

Generative music for "Marking". One ES module, `score.js`, with no dependencies. The organ, piano, clarinet, viola and marimba are single recorded notes (`samples/`, sources in `CREDITS.md`). The voice, footsteps and room noises are synthesised, and so is everything else if the recordings are missing. In the fiction it is Ruth Ebeling's lost score, played by seven tired professionals on an old tape, until the tape comes off.

Try it: `cd score && python3 -m http.server`, then open `http://localhost:8000/demo.html`. Opening the file directly will not work, because browsers refuse module imports from `file://`.

## The band

This table is the reference for voice numbers, instruments and counts.

| Index | Id | Section, carried by | Instrument | Cycle | Phrases inside it |
|---|---|---|---|---|---|
| 0 | `laying-out` | Laying Out, Ambrose | Ruth's piano, with the first organ under it | 11 counts of two pulses | 5, 6 (or 7, 4). Five notes rise, then the same five and one more, with a low note under each group. |
| 1 | `herring` | Herring, Casimir | clarinet | 13 pulses | 3, 3, 3, 3, 1. The thirteenth is empty. |
| 2 | `mooring-noor` | Mooring, Noor | bass clarinet | 12 pulses | 3, 3, 3, 3 |
| 3 | `mooring-piet` | Mooring, Piet | viola | 12 pulses | 4, 4, 4. Meets Noor's line every twelfth. |
| 4 | `ebb` | Ebb, Sunniva | woman's voice, no words | 9 pulses | 5, 4. A tone goes out over five, air comes back over four. |
| 5 | `reeds` | Reeds, Hedda | marimba | none | A pulse and no count: a shake between two neighbouring bars. |
| 6 | `the-holding` | The Holding, Emeric | second organ | 5 pulses | 5. It turns in place and never grows, one note to a pulse. |

There is no flute and no separate bass. Low notes come from the first organ's pedal and the bass clarinet, and in the Holding from the second organ's pedal. Pell's half a clarinet part is Casimir's line, and Piet's exercise books hold the viola.

## The clock

There is one clock, 150 pulses to the minute, and every cue uses it. A pulse is 0.4 s.

- One five lasts 2 s. Forty fives are 80 s, the Holding as written.
- The solo is 1, 2, 3, up to 25 and back to 1: 625 pulses, 125 fives, 4 minutes 10 seconds.
- `inward-wing` plays the solo's single note and the second organ's five together. They end together after 625 pulses and 125 fives.

Outside Laying Out, the score counts single pulses. The bible and the film list count Mooring and Ebb in twos (75 to the minute), so one danced round there is two rounds of music: 24 pulses for Mooring, 18 for Ebb.

### Counts and phrases

```js
// the player's own list, two pulses to a count
const stop = score.onCount([7, 4], (c) => {
  c.count; c.of; c.index;      // 3, 7, 0: third count of the first phrase
  c.starts; c.last;            // first count of a phrase, last count of a phrase
  c.heardAt; c.endHeardAt;     // when this count, and the end of this phrase, leave the speakers
}, { unit: 2 });

// or a voice's own phrases
score.onCount('herring', (c) => {});
```

Times are on `performance.now()`. Lists count from the start of the cue, so start it with `{ from: 0, now: true }`.

### Go, hold, let go

```js
const go = score.measure(down.timeStamp, null, { unit: 2 });              // on the press
const held = score.measure(down.timeStamp, up.timeStamp, { unit: 2 });    // on the release
held.counts;   // 7
```

A phrase starts on the next count after the press, and its length is the nearest whole count to the release. A press up to a quarter of a count late still catches that count (`grace`). `startHeardAt` says when the phrase starts.

### Pulses

```js
const stop = score.onPulse((p) => {}, { ahead: 0.12 });   // about 0.12 s before each pulse is heard
const c = score.clock();                                  // the position now, or null
```

- Both carry `pulse`, `sinceCue`, `placeInFive`, `fives`, `counts` (one per voice, with `count`, `of`, `begins` and `phrase`), `accents` (ids of voices starting a phrase), `solo` (`{ group, place, rising }`), `field`, `inStillness` and `cue`.
- Pulse events add `heardAt`, plus `time` and `gridTime` on the audio clock.
- `clock()` adds `phase` (0 to 1 through the pulse), `nextPulseAt` (audio clock), `nextPulseHeardAt`, `nextFiveAt` and `nextFiveHeardAt`. Use it for anything drawn every frame.
- `ahead` can be up to 0.6 s. Events arrive in batches about every 40 ms. After a pause, times given before it no longer hold.
- Everything is reported as heard, with the output delay the browser reports taken off. Bluetooth headphones often under-report theirs, so keep a manual offset setting.

### When the player leads a count

```js
addEventListener('keydown', (e) => { const r = score.lead(e.timeStamp); });
score.leadEnd();
```

`lead` returns `{ pulse, offset, habit, spread, steadiness, lean }`. `steadiness` (0 to 1) depends only on how uneven the player is, so constant lateness costs nothing. The band moves half way toward the player's habit, by at most 70 ms, and comes home when they stop. In `inward-wing` and the solo cues it never leans.

### Learning cues

The `-certain` cues have fixed memory. For a bout use the `learn-` version, which follows `setMemory` while it plays: `learn-laying-out`, `learn-herring`, `learn-mooring-noor`, `learn-mooring-piet`, `learn-mooring`, `learn-ebb`, `learn-reeds`, `learn-holding`, `learn-inward`. They start from pulse 0.

```js
score.setMemory(1 - sure);
score.cue('learn-laying-out', { from: 0, now: true });   // on the first press
score.setEleven('both');                                 // when the second layer arrives
```

- To start the solo at group 12: `score.cue('learn-inward', { from: soloStart(12) })`. `soloStart(12, true)` is the same group on the way down.
- `setMemory` takes about a second to be heard. Set `memorySeconds` when creating the score to change that.
- Any other cue can follow memory with `score.cue(id, { memory: 'follow' })`.

## How the players play

Nobody is on the clock, and nobody is off it without a reason.

| Player | Habit |
|---|---|
| Piano, first organ | Slows into the top of the six because she looks up at the wing, and is back by the one. Wide reaches cost her hands a moment. |
| Clarinet | Each note of a run is a little earlier than the last. The breath before the next entry puts it right. |
| Bass clarinet | The lower the note, the later it speaks. |
| Viola | Late by the size of the shift, slightly sharp when it goes up. |
| Voice | Waits for air. High notes need more of it. |
| Marimba | Right hand leads left. The arms tire over a stretch. |
| Second organ | Does what the first organ did, a moment later. |

The band pushes on through the first half of a harmony and eases through the second. What remains is a few milliseconds of tired hands. `human` in a cue scales all of it. The playing differs from visit to visit; pass `visit: 7` to repeat one.

`setMemory` works on top of that. As it rises the music comes apart in order: first the notes between, then the figure, then the tune's passing notes. The low notes and the first and last note of each phrase of the tune are never lost, so the count can always be found. Players hesitate by a few hundredths of a second at most, and the sound moves further off.

## The tune and the chords

Eight chords, always in this order, under everything:

**Dm7, C6, B♭maj9, F/A, Gadd9, Am7, B♭6, C6/9**, and round again.

The bass walks D, C, B♭, A, G and back up A, B♭, C. The note A fits all eight. That is why the solo's one note, and the A that ends the tune, can stay still while the ground moves.

The tune is one long line cut into seven phrases, one for each section. A phrase has eight chords. A section heard alone has only its own phrase. When all seven are back, the phrases are played end to end, and that is the only time the whole tune is heard. It takes 625 pulses (4:10), the same as the solo and the wait.

**Laying Out**, on the piano. Each group of five notes is one eleven. The notes fall on counts 1, 3, 4, 6 and 8, so the tune moves for seven and holds for four.

| Eleven | Notes | Chords |
|---|---|---|
| 1 | D5 E5 F5 E5 C5 | Dm7, C6 |
| 2 | B♭4 C5 D5 C5 A4 | B♭maj9, F/A |
| 3 | B4 C5 D5 E5 G5 | Gadd9, Am7 |
| 4 | F5 E5 D5 C5 D5 | B♭6, C6/9 |

The other six, with bars between the chords:

| Section | Instrument | Notes |
|---|---|---|
| Herring | clarinet | A4 D5 \| E5 C5 \| D5 F5 \| E5 C5 \| D5 G5 \| E5 C5 \| D5 E5 F5 \| E5 |
| Mooring (Noor) | bass clarinet | F4 E4 \| E4 C4 \| D4 C4 \| C4 \| D4 B3 \| C4 E4 \| F4 D4 \| E4 |
| Mooring (Piet) | viola | A4 D5 \| C5 G4 \| A4 B♭4 \| C5 \| D5 B4 \| C5 E5 \| D5 F5 \| E5 D5 |
| Ebb | voice | A4 \| G4 \| F4 \| G4 \| B4 \| C5 \| D5 \| E5 |
| Reeds | marimba, shaken | D5 \| E5 \| F5 \| E5 \| D5 \| C5 \| D5 \| E5 |
| The Holding | second organ | D5 \| C5 \| B♭4 \| A4 \| A4 \| A4 \| A4 \| A4 |

Noor's and Piet's phrases fit together as a duet, which is how the `mooring-…` cues play them.

### The shape of Laying Out

Twelve elevens and then round again, after one eleven of figure to walk in: four with the tune, four fuller with a second line under it, two with almost nothing, and two with the tune nearly alone. In the other sections the tune is heard for eight chords and then the figure goes on without it for eight.

### Two arrangements

```js
createScore({ arrangement: 'piano' })   // the default: the piano leads, as in preview/a-laying-out.mp3
createScore({ arrangement: 'organ' })   // organ, with the tune on a clarinet, as in preview/b-laying-out.mp3
```

In the game this is the line `const LED_BY = 'piano'` near the top of `play/src/sound.js`. The tape is a piano in both.

The material was written for this game. It has not been checked against existing music by a person or a database.

## Why it does not loop

The chords and the tune come back on purpose. What goes round between them changes.

- `turn`: every so many pulses, each part changes one inner note of its figure. At most three are away from home at once. The order comes from the visit and never comes round.
- `rest`: in the reading cues, each player sits out for about 20 s now and then. Whoever has the tune does not.

Measured on the written notes for an hour of each cue, one visit, without the looseness of the playing. "Loops" is the longest that the music equals itself a moment earlier.

| Cue | Exact repeat of the whole | Loops for at most | Longest passage heard twice |
|---|---|---|---|
| Laying Out (`tape-`, `-certain`, `-remade`), `pulse-lost` | none in 60 min | 4 s | 73 s |
| `short-count` | after 4:30 | 29 s | the whole climb |
| Herring, Mooring, Ebb, Reeds (`-certain`, `-remade`) | none in 60 min | 0 s | 32 s |
| `mooring-together` | none in 60 min | 4 s | 54 s |
| `ebb-hum` | none in 60 min | 140 s: one person humming the same phrase | 148 s |
| `exercise-book` | none in 60 min | 4 s | 118 s |
| `the-five`, Holding | none in 60 min | 7 s | 19 s |
| `inward-wing`, `inward-solo` | none in 4:10 | 11 s | 17 s |
| `change-1` to `change-5` | none in 60 min | 26 s | 29 s |
| `rehearsal`, `performance`, `flood` | none in 60 min | 2 s | 3 s |
| `room-sparse`, `room-warm`, `threshold` | none in 60 min | 22 s | 45 s |

## The eleven, both ways

`score.cue('laying-out-certain', { eleven: 'both' })`, or `score.setEleven(mode)` while it plays. Three things mark the division: the chord changes, a low note falls, and the figure starts again from the bottom.

- `'5+6'` (default): on 1 and 6. The figure goes up five steps, then the same five and one more.
- `'7+4'`: on 1 and 8. The figure goes up for seven and comes down for four.
- `'both'`: the piano stays in five and six, while soft footfalls walk seven and a low tone goes down over four.

The tune is the same in all three. It moves for seven counts and then holds one note for four, so somebody who follows the tune is sure of seven and four while the ground under them turns at six. The tape is always five and six.

`setEleven` lasts until `setEleven(null)`.

## API

| Call | Effect |
|---|---|
| `createScore(options)` | `arrangement` (see above), `recordings` (as for `loadRecordings`, ready before the first key press), `volume`, `muted`, `voices`, `memory`, `memorySeconds`, `cues`, `visit`, `pauseWhenHidden` (default true), `onEnd(cueId)`, `onNote(note)`, `warn` |
| `unlock()` | Creates or resumes audio. Call it in a click or key handler. Earlier calls are remembered. |
| `cue(id, { from, now, eleven, tape, memory })` | Crossfades on the next "one" of a five, at most 2 s away. From silence it starts after half a second, with somebody breathing in, a stool or a switch. With `now` it starts at once, or on the next pulse. |
| `setVoices(array)` | For each voice: `true` recovered or restored, `'remade'`, `false` absent, `'still'` left. |
| `setMemory(0..1)` | 0 certain, 1 uncertain. |
| `setTape(0..1 or null)` | Overrides every cue's tape. `null` gives it back. |
| `setFocus(i or null)` | Brings one voice forward. |
| `onPulse`, `onCount`, `clock`, `measure`, `lead`, `leadEnd` | See "The clock". |
| `pause()`, `resume()` | Finishes the round of five, lets the room go quiet, then stops. Resumes on the next one. |
| `sound(kind, { surface, level, delay })` | One sound: `foot` (`lino`, `stone`, `boards`, `wet`), `patten`, `knuckle`, `chair`, `breath`, `switch`. |
| `loadRecordings(map)` | See below. |
| `silence(seconds)`, `setMuted(bool)`, `setVolume(0..1)`, `dispose()` | |
| `getState()` | The clock's fields, `chord`, `singing` (the voice whose phrase of the tune this is, or `null`), plus each voice's state and sounding notes. |
| `defineCue(id, def)`, `listCues()` | |
| `renderOffline({ duration, events, ...options })` | The same engine, faster than real time. Resolves to `{ buffer, notes }`. |

A hidden tab fades out at once and stops the clock; it resumes at the same pulse.

### Absent, still, left and off

- `false` takes a voice out, and nothing fills its place.
- `'still'` also stops everyone else for the length of that voice's own count, once every 72 s. In the Flood this is how a left section cuts through the others.
- `cue('left')`, or any id ending in `-left`, is a section with nobody playing and the room still on: air, a chair, a heel. The caller decides how long it lasts.
- `cue('off')` is real silence, for outdoors and for rooms with no music.

## Tape

`tape` in a cue is how much of it comes through the old cassette: 0 is the players in the room, 1 is the rehearsal tape. It adds wow and flutter, saturation, a narrower band and hiss. Uncertain memory adds more.

`cue('inward-wing')` takes the tape off for the rest of the session. A game loaded from a save after chapter 13 should call `setTape(0)` itself, and one going back to an earlier chapter `setTape(null)`.

## Cues

| Cue | What sounds |
|---|---|
| `pulse-lost` | Laying Out with most notes missing, with the tram's wheels knocking five and six |
| `tape-laying-out` | Upright piano on the cassette |
| `laying-out-certain`, `-remade` | Piano and first organ, or organ and clarinet |
| `short-count` | One key: one note, rest, two notes, rest |
| `shoal` | Casimir's version: clarinet squared to twelve, a kick drum, played by a machine |
| `herring-certain`, `-remade` | Clarinet and one recovered voice |
| `count-lost` | Every recovered voice right, none agreeing on where one is |
| `table-tap`, `table-keys` | Noor's line on knuckles; Laying Out's rhythm on fingertips |
| `exercise-book` | Piet's viola line on chime bars, played by a child |
| `mooring-noor-…`, `mooring-piet-…`, `mooring-…` | One half, or both, each `-certain` and `-remade` |
| `mooring-together` | The two halves settling into each other over 48 s |
| `ebb-hum`; `ebb-certain`, `-remade` | A hum in a corridor; the voice and up to two others |
| `reeds-certain`, `-remade` | Marimba and up to two others. Remade starts from one note and spreads. |
| `the-five` | The five alone |
| `holding-certain`, `-remade` | The five, its phrase of the tune, and a low note that moves with the chords. Remade: the low note comes up from nothing over about four minutes. |
| `inward-wing` (also `inward-wait`) | The five and the solo's count over the slow chords, 625 pulses, no tape |
| `inward-solo` | The solo's one note. Recovered voices enter one by one between groups 17 and 23 and leave the same way. |
| `change-1` to `change-5` | The scene changes: the five on one organ, one harmony. Every fifth five is empty, for KNEE's count or its absence. In `change-5` the chord moves once, after 30 s. |
| `learn-…` | See "Learning cues" |
| `rehearsal`, `performance`, `flood` | All recovered voices, and the whole tune. `flood` brings them in over about 3 min 30 s, the Holding first, and plays the phrases from the last section to the first. |
| `room-sparse`, `room-warm`, `threshold`, `ground` | For reading |
| `left`, `off` | See above |

- Cues for one named part (`only` in the table) play it whatever `setVoices` says.
- `rehearsal`, `performance`, `flood`, the reading cues and the `learn-` cues follow `setMemory`. The others do not.
- After the solo cues reach 625 pulses the players stop, `onEnd` is called and the room stays on until the next cue.
- An unknown id falls back to a cue with the same first word, or to `room-sparse`, with one console warning.

To add one: `score.defineCue('kitchen', { like: 'room-sparse', voices: 3, order: [3, 5, 0], tape: 0.6 })`, or add a row to `CUE_TABLE` in `score.js`. The comment above the table explains every field. `turn` and `rest` keep it from looping. `plan`, `each`, `intro` and `tunes` choose where the chords come from and who has the tune. Tempo is not a field.

## Recordings

In `samples/`, as MP3 inside two scripts so that they load from a page opened as a file:

- `chapter1.js` (5.2 MB, 3.9 MB of it sound): piano, first organ, pedal, clarinet, viola. The game has this one.
- `company.js` (0.7 MB): second organ and marimba. Add it when the later sections go in: `score.loadRecordings(COMPANY)`.

The bass clarinet uses the clarinet's notes played lower. A recording may also be `{ data, cents }`, where `cents` says how far out of tune it is, and a list under one pitch goes from soft to loud.

### Still to record

Each file replaces one synthesised sound. Add them one at a time, in any order. A missing or broken file leaves the synthesised sound in place.

```js
score.loadRecordings({
  voice: { 64: 'rec/voice-e4.wav', 69: 'rec/voice-a4.wav', 72: 'rec/voice-c5.wav', 76: 'rec/voice-e5.wav' },
  'step-boards': ['rec/boards-1.wav', 'rec/boards-2.wav', 'rec/boards-3.wav'],
});
```

| Slot | Record | Files |
|---|---|---|
| `voice` | One woman, "ah" nearly closed, soft, no words, dying away over the breath | One per pitch, keyed by MIDI number: 64 E4, 66 F♯4, 67 G4, 69 A4, 71 B4, 72 C5, 74 D5, 76 E5. At least 64, 69, 72 and 76. Each 3 s or longer. |
| `hum` | A woman, mouth shut, in a stairwell | 67 G4, 69 A4 and 74 D5, 3 s or longer |
| `step-lino`, `step-stone`, `step-boards`, `step-wet` | One step each, from the dance takes | 4 to 8 takes each |
| `patten` | Wood set down on a wet board | 4 to 8 takes |
| `knuckle`, `fingertip` | One knock on a table | 4 to 8 takes each |
| `call-five`, `call-six` | A woman, bored and exact, saying "five" and "and six" | 2 or 3 takes each. Heard only on the rehearsal tape, and only once recorded. |
| `breath`, `chair`, `page`, `switch`, `thump` | A breath in before playing, a wooden chair, a page, a lamp switch, a heel | 3 to 6 takes each, optional |

Record as WAV, 44.1 or 48 kHz, mono, close, in a quiet room. Leave breath and creak in. Start each file within 5 ms of the sound, because the engine places the start of the file on the beat. Do not add reverb or compression. Levels are matched automatically: held tones by loudness, single sounds by peak.

## Previews

In `preview/`. Listen to these three first. They are the same 45 seconds, matched in loudness:

- `a-laying-out.mp3`: led by the piano. This is the one in the game.
- `b-laying-out.mp3`: organ, with the tune on a clarinet and a viola joining under it.
- `old-laying-out.mp3`: what was there before.

Then:

1. `1-shop-tape`: the cassette in the shop.
2. `2-learning-it`: the first count, from unsure to sure. The tune comes together. The chords move to five and six at the first eleven after 45 s.
3. `3-laying-out-changed`: Ambrose's changed version.
4. `4-mooring-two-together`: Noor's and Piet's phrases as a duet.
5. `5-whole-tune-all-seven`: all seven phrases end to end, 4:10.
6. `6-reading`: `room-warm` in chapter 1, one voice.
7. `7-inward-from-the-wings`: the wait, 4:10.

### Not in the game: `pieces.js`

Four written-out trials, played on the same recorded notes by a separate file. `score.js` and the cues are unchanged by them.

- `c-laying-out.mp3`: the present tune and chords, piano in the lead, with the half-count played. The low note is struck again for each group: 3+2 | 3+3 in five and six, 3+2+2 | 2+2 in seven and four. One eleven of figure alone, the four elevens of the tune over five and six, the first and last elevens again over seven and four (from 0:44), then the home chord.
- `g-laying-out.mp3`: the outside musician's revised tables (`design/gemini-music/answer.md`), note for note. The tune is on the clarinet. Seven and four from 0:35.
- `g-laying-out-piano.mp3`: the same with the piano on the tune.
- `c-whole-tune.mp3`: seven phrases of four chords instead of eight, each still in its section's own count, all made from the first three notes of Laying Out and the fall after them. The piano leaves after its phrase and comes back in Reeds. Everybody plays in the Holding, whose last five is empty, and then the piano finishes Laying Out alone.

| Phrase | Pulses | Notes |
|---|---|---|
| Laying Out, first half | 44 | D5 E5 F5 E5 C5 \| B♭4 C5 D5 C5 A4 |
| Herring | 52 | D5 E5 G5 \| E5 C5 \| D5 E5 F5 \| E5 |
| Mooring (Noor) | 48 | F4 G4 A4 \| G4 E4 \| D4 E4 F4 \| A4 |
| Mooring (Piet) | 48 | B4 C5 D5 \| E5 C5 \| D5 E5 F5 \| G5 |
| Ebb (voice, then clarinet) | 36 | A5, G5 F5 \| G5, E5 C5 \| F5, E5 D5 \| C5, D5 E5 |
| Reeds | 44 | D5 E5 G5 \| E5 D5 C5 \| D5 E5 F5 \| G5 E5 |
| The Holding | 40 | D5 E5 F5 \| E5 G5 \| F5 D5 \| C5, then nothing for five |
| Laying Out, second half | 44 | B4 C5 D5 E5 G5 \| F5 E5 D5 C5 D5 |

The six middle phrases are 268 pulses. 44 + 268 + 44 + 268 + 1 = 625, so the long cue can play the six twice and end on a single pulse. The preview plays the first 357. The second time round the six would fall on the other four chords, and those versions are not written.
