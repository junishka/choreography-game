# The score for Inward

Generative music for "Marking". One ES module, `score.js`, with no dependencies. Everything is synthesised until you supply recordings (see "Recordings we need"). In the fiction it is Ruth Ebeling's lost score, played by seven tired professionals on an old tape, until the tape comes off.

Try it: `cd score && python3 -m http.server`, then open `http://localhost:8000/demo.html`. Opening the file directly will not work, because browsers refuse module imports from `file://`.

## The band

This table is the reference for voice numbers, instruments and counts.

| Index | Id | Section, carried by | Instrument | Cycle | Phrases inside it |
|---|---|---|---|---|---|
| 0 | `laying-out` | Laying Out, Ambrose | first organ | 11 counts of two pulses | 5, 6 (or 7, 4). Five notes rise, then the same five and one more, with a low note under each group. |
| 1 | `herring` | Herring, Casimir | clarinet | 13 pulses | 3, 3, 3, 3, 1. The same rising figure enters each time. The thirteenth is empty. |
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
| First organ | Slows into the top of the six because she looks up at the wing, and is back by the one. Wide reaches cost her hands a moment. |
| Clarinet | Each note of a run is a little earlier than the last. The breath before the next entry puts it right. |
| Bass clarinet | The lower the note, the later it speaks. |
| Viola | Late by the size of the shift, slightly sharp when it goes up. |
| Voice | Waits for air. High notes need more of it. |
| Marimba | Right hand leads left. The arms tire over a stretch. |
| Second organ | Does what the first organ did, a moment later. |

The band pushes on through the first half of a harmony and eases through the second. What remains is a few milliseconds of tired hands. `human` in a cue scales all of it. The playing differs from visit to visit; pass `visit: 7` to repeat one.

`setMemory` works on top of that. As it rises, notes go missing, players drift in time and pitch, attacks soften and the tape gets worse. The "one" of each cycle drifts least.

## Harmony and change

Three notes, A, D and E, belong to every harmony. Two colour notes and the low note move around them: D (F♯ B), C (F♯ C), G (G B♭), B♭ (B♭ C), F (F C), A (G B). Each lasts 72 s in the ensemble and 70.4 s (eight elevens) in the Laying Out cues. The Holding, the wing, the solo and the scene changes stay on A, which is suspended. The Flood opens on D.

The harmony turns every 72 s. Half way between, one note is added to or taken from one of the clarinet, bass clarinet or viola. Nothing swells, except the low note in `holding-remade`, which the bible asks for.

There is no tune, on purpose: the bible says that the count is the only thing to hold on to.

The material was written for this game. It has not been checked against existing music by a person or a database.

## Why it does not loop

The counts and the first note of each cycle are fixed. Everything inside them moves.

- `turn`: every so many pulses, each part changes one inner thing. A note goes to its neighbour, a figure gains or loses a note, or an accent moves. At most three things are away from home at once. The order comes from the visit and never comes round.
- `rest`: in the reading cues, each player sits out for about 20 s now and then.
- `rotate`: in the reading cues, one player hands over to another every 2 min 24 s, when more are recovered than the cue lets sound.

The table gives the written notes only, with every voice recovered unless it says otherwise. It leaves out the looseness of the playing, which never repeats either. "Loops" is the longest that the music equals itself a moment earlier. Worst of eight visits, an hour each. It describes the parts together: inside the full ensemble a single part changes about once in 50 s, so its own line may go round five times or more before it moves.

| Cue | Exact repeat of the whole | Loops for at most | Longest passage heard twice |
|---|---|---|---|
| `pulse-lost`, `laying-out-certain`, `laying-out-remade` | none in 60 min | 35 s | 35 s |
| `tape-laying-out` | none in 60 min | 20 s | 36 s |
| `short-count` | after 4:30 | 29 s | the whole climb |
| `shoal` | none in 60 min | 37 s | 44 s |
| `herring-certain` | none in 60 min | 0 s | 7 s |
| `count-lost`, `rehearsal`, `performance` | none in 60 min | 0 s | 1 s |
| `table-tap` | none in 60 min | 38 s | 43 s |
| `exercise-book` | none in 60 min | 37 s | 48 s |
| `mooring-noor-certain`, `mooring-piet-certain`, `mooring-noor-remade`, `mooring-piet-remade` | none in 60 min | 0 s | 24 s |
| `mooring-certain`, `mooring-remade` | none in 60 min | 0 s | 18 s |
| `mooring-together` | none in 60 min | 17 s | 18 s |
| `ebb-hum` | none in 60 min | 41 s | 48 s |
| `ebb-certain`, `ebb-remade`, `reeds-remade` | none in 60 min | 0 s | 3 s |
| `table-keys` | none in 60 min | 38 s | 46 s |
| `reeds-certain` | none in 60 min | 0 s | 5 s |
| `the-five` | none in 60 min | 36 s | 56 s |
| `holding-certain`, `holding-remade` | none in 60 min | 8 s | 55 s |
| `inward-wing` | none in its 4:10 | 7 s | 14 s |
| `inward-solo` | none in its 4:10 | 11 s | 17 s |
| `change-1`, `change-2`, `change-3`, `change-4`, `change-5` | none in 60 min | 26 s | 57 s |
| `flood` | none in 60 min | 19 s | 19 s |
| `room-sparse` | none in 60 min | 22 s | 23 s |
| `room-sparse` (organ only), `room-warm` (organ only), `threshold` (organ only) | none in 60 min | 34 s | 63 s |
| `room-warm` | none in 60 min | 20 s | 21 s |
| `threshold` | none in 60 min | 21 s | 22 s |
| `herring-remade` | none in 60 min | 0 s | 22 s |

`short-count` is one climb to 25 and back, so it starts again after 4 min 30 s. The `learn-` cues are written the same way as the cues they come from.

## The eleven, both ways

`score.cue('laying-out-certain', { eleven: 'both' })`, or `score.setEleven(mode)` while it plays. The three readings use the same pitches in any given round; only weight and the low note move.

- `'5+6'` (default): the weight and the low note fall on 1 and 6.
- `'7+4'`: they fall on 1 and 8.
- `'both'`: the organ stays in five and six, while soft footfalls walk seven and a low tone goes down over four. Use it on the tide steps, where the notes and the feet "come out at the same door".

`setEleven` lasts until `setEleven(null)`.

## API

| Call | Effect |
|---|---|
| `createScore(options)` | `volume`, `muted`, `voices`, `memory`, `memorySeconds`, `cues`, `visit`, `pauseWhenHidden` (default true), `onEnd(cueId)`, `onNote(note)`, `warn` |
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
| `getState()` | The clock's fields plus each voice's state and sounding notes. |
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
| `pulse-lost` | First organ, most notes missing, with the tram's wheels knocking five and six |
| `tape-laying-out` | Upright piano on the cassette |
| `laying-out-certain`, `-remade` | First organ alone |
| `short-count` | One key: one note, rest, two notes, rest |
| `shoal` | Casimir's version: clarinet squared to twelve, a kick drum, played by a machine |
| `herring-certain`, `-remade` | Clarinet and one recovered voice |
| `count-lost` | Every recovered voice right, none agreeing on where one is |
| `table-tap`, `table-keys` | Noor's line on knuckles; the first organ's line on fingertips |
| `exercise-book` | Piet's viola line on chime bars, played by a child |
| `mooring-noor-…`, `mooring-piet-…`, `mooring-…` | One half, or both, each `-certain` and `-remade` |
| `mooring-together` | The two halves settling into each other over 48 s |
| `ebb-hum`; `ebb-certain`, `-remade` | A hum in a corridor; the voice and up to two others |
| `reeds-certain`, `-remade` | Marimba and up to two others. Remade starts from one note and spreads. |
| `the-five` | The five alone |
| `holding-certain`, `-remade` | The five over a held low A. Remade: the low A comes up from nothing over about four minutes. |
| `inward-wing` (also `inward-wait`) | The five and the solo's count, 625 pulses, no tape |
| `inward-solo` | The solo's one note. Recovered voices enter one by one between groups 17 and 23 and leave the same way. |
| `change-1` to `change-5` | The scene changes: the five on one organ, one harmony. Every fifth five is empty, for KNEE's count or its absence. In `change-5` the harmony moves once, after 30 s. |
| `learn-…` | See "Learning cues" |
| `rehearsal`, `performance`, `flood` | All recovered voices. `flood` brings them in over 3 min 36 s, the Holding first. |
| `room-sparse`, `room-warm`, `threshold`, `ground` | For reading |
| `left`, `off` | See above |

- Cues for one named part (`only` in the table) play it whatever `setVoices` says.
- `rehearsal`, `performance`, `flood`, the reading cues and the `learn-` cues follow `setMemory`. The others do not.
- After the solo cues reach 625 pulses the players stop, `onEnd` is called and the room stays on until the next cue.
- An unknown id falls back to a cue with the same first word, or to `room-sparse`, with one console warning.

To add one: `score.defineCue('kitchen', { like: 'room-sparse', voices: 3, order: [3, 5, 0], tape: 0.6 })`, or add a row to `CUE_TABLE` in `score.js`. The comment above the table explains every field. `turn`, `rest` and `rotate` keep it from looping. Tempo is not a field.

## Recordings we need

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

In `preview/`:

1. `1-build-one-to-seven`: the voices enter in index order, no tape.
2. `2-memory-1-to-0`: all seven, uncertain to certain.
3. `3-reading-cue`: `room-warm`.
4. `4-eleven-both-ways`: two elevens each of five-and-six, seven-and-four and both, then the remade version.
5. `5-tape-then-present`: the same 36 s of six voices as tape, then in the room.
6. `6-each-player-alone`: each voice for about 14 s, in index order. Use this for the hand test.
7. `7-scene-changes-4-and-5`: the last two changes. Only the second one moves.
8. `8-inward-wing`: the whole 4:10.
9. `9-reading-long-six-recovered`: `room-warm` for 3 min 20 s, with six voices recovered. A player changes at 2:24.
10. `10-reading-long-organ-only`: `room-sparse` for 3 min 20 s as in chapter 1, one voice and its rests.
