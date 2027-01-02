# The score for Inward

Generative music for "Marking". One ES module, `score.js`, with no dependencies. The band is single notes made by the outside musician's program; the tape's piano and the cues around it are single recorded notes (`samples/`, sources in `CREDITS.md`). Footsteps and room noises are synthesised, and so is everything else if the notes are missing. In the fiction it is Ruth Ebeling's lost score, played by seven tired professionals on an old tape, until the tape comes off.

Try it: `cd score && python3 -m http.server`, then open `http://localhost:8000/demo.html`. Opening the file directly will not work, because browsers refuse module imports from `file://`.

## The band

This table is the reference for voice numbers, instruments and counts.

| Index | Id | Section, carried by | Instrument | Cycle | Phrases inside it |
|---|---|---|---|---|---|
| 0 | `laying-out` | Laying Out, Ambrose | marimba, first organ, bass clarinet, and the tune on a clarinet (in `'piano'`, on the piano) | 11 counts of two pulses | 5, 6 (or 7, 4). A half-count figure that starts again from its low note at each group. |
| 1 | `herring` | Herring, Casimir | clarinet | 13 pulses | 3, 3, 3, 3, 1. The thirteenth is empty. |
| 2 | `mooring-noor` | Mooring, Noor | French horn (in `'piano'`, bass clarinet stand-in) | 12 pulses | 3, 3, 3, 3. Four bars of twelve pulses, forty-eight in all; pulse 14 is empty. |
| 3 | `mooring-piet` | Mooring, Piet | solo viola over thumb-plucked cello (band viola in whole-tune cues) | 36 pulses (12 in whole-tune cues) | Four eight-pulse viola figures against six-pulse cello figures (Am9 12, Fmaj7 12, D6/9 6, G6/9 6); bare foot on 1, 9, 17, 25, 33. |
| 4 | `ebb` | Ebb, Sunniva | closed-lips hum, felt-muffled low marimba, wooden alto flute (chapter 5); voice (whole tune) | 45 pulses (five nines; 36 in whole-tune cues) | 5, 4. Five breaths of nine (five out, four in): one tone per breath in nines 1–4, silent voice in nine 5, five-pulse marimba under nine-pulse breath, rising alto flute on the four pulses in. |
| 5 | `reeds` | Reeds, Hedda | marimba | none | A pulse and no count: a shake between two neighbouring bars. |
| 6 | `the-holding` | The Holding, Emeric | second organ | 5 pulses | 5. It turns in place and never grows, one note to a pulse. |

There are seven players, matching the seven sections: the reed player doubles clarinet, bass clarinet, and wooden alto flute, freeing chair 2 for the French horn. There is no separate bass. Low notes in Laying Out and Herring come from the bass clarinet, in chapter four's Mooring (Piet) from the thumb-plucked cello, in chapter five's Ebb from the low rosewood marimba, and in the Holding from the second organ's pedal; Noor's half of Mooring is carried by the French horn with the first organ standing under it as sparse posts. Pell's half a clarinet part is Casimir's line, and Piet's exercise books hold the viola.

## The clock

The score's base clock is 150 pulses to the minute (a pulse is 0.4 s). Chapter one and the whole-company cues keep this clock unchanged (`rate: 1`).

A cue may set `rate` (or pass `rate` to `cue()`) to scale its pulse rate (`pd = 0.4 / rate`) while keeping recorded single notes at their own pitch and releasing held notes cleanly at the shorter duration so they do not pile up or bleed into rests. Chapter two's Herring cues (`shoal`, `herring-certain`, `learn-herring`, `count-lost`) run at `rate: 1.101`, giving a pulse of 0.3633 s and three pulses to a count of 1.090 s (matching Herring's captured 32.7-frame count at 30 fps). `herring-remade` runs at `rate: 0.734` (two thirds of that speed, 0.5450 s a pulse, 1.635 s a count, 21.25 s for thirteen counts). Chapter three's Noor cues run at `rate: 1` (0.4 s a pulse, 0.8 s a count, 19.2 s for 24 counts), except `learn-mooring-noor` when the game passes `rate: 0.75` for the four learning rounds (0.5333 s a pulse, 1.0667 s a count, 25.6 s a round), and `mooring-noor-remade`, which uses a piecewise `tempoMap` to slow to `rate: 2/3` across counts 9 to 17 (pulses 16 to 33, 0.6 s a pulse, 1.2 s a count) and return to `rate: 1` on count 18 (pulse 34), finishing its 24 counts in 22.8 s. Chapter four's Piet cues (`learn-mooring-piet`, `mooring-piet-certain`, `mooring-together`, `mooring-foot`) run on 36 pulses at `rate: 1` (14.4 s; `learn-mooring-piet` also runs at `rate: 0.75`, 19.2 s), and `mooring-piet-remade` uses `tempoMap: [[0, 1], [28, 2/3]]` so pulses 29 to 36 run at two thirds speed (16.0 s danced). Chapter five's Ebb cues (`learn-ebb`, `ebb-certain`, `ebb-held`, `ebb-hum`) run on 45 pulses (five nines of 5 out + 4 in, 18.0 s at `rate: 1`, 24.0 s at `rate: 0.75`; `ebb-held` loops one 9-pulse breath and `ebb-hum` loops four wrong-way-round 4+5 nines), and `ebb-remade` uses `tempoMap: [[0, 1], [9, 2/3], [18, 1], [36, 2/3]]` so nines 2 and 5 run at two thirds speed (21.6 s).

A piece-so-far cue (`top-herring`, `top-mooring-noor`, `top-mooring-piet`, `top-ebb`, built from the `STRETCHES` table) runs across several speeds in one unbroken cue without a gap or fade: Laying Out (34 counts of 2 pulses at `rate: 1`, 0.8 s a count, plus 4/30 s breath at the end of count 34, 27.333 s), the getting up (`rise`, 5 counts of 3 pulses at `rate: 45/46`, 1.2267 s a count, to 33.467 s), Herring (13 counts of 3 pulses at `rate: 1.101`, 1.0899 s a count, to 47.636 s), Mooring Noor (`mooring-noor`, 24 counts of 2 pulses at `rate: 1`, 19.2 s), Mooring Piet (`mooring-piet`, 18 counts of 2 pulses at `rate: 1`, 14.4 s), and Ebb (`ebb`, 45 pulses of 1 pulse at `rate: 1`, 18.0 s, ending open on pulse 45 with the room's tail and silence). Later chapters add a stretch entry in `STRETCHES` and one line in `CUE_TABLE`.

- At `rate: 1`, one five lasts 2 s. Forty fives are 80 s, the Holding as written.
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

// or a piece-so-far cue's stretches ('laying-out', 'rise', 'herring', ...)
score.onCount('top-herring', (c) => {
  c.stretch; c.count; c.of;            // 'rise', 2, 5
  c.countSeconds; c.countMs;           // 1.2267, 1226.7
  c.heardAt; c.nextCountHeardAt; c.endHeardAt;
});
```

Times are on `performance.now()`. Lists count from the start of the cue, so start it with `{ from: 0, now: true }`. Passing `'stretch'` (or a callback directly as `score.onCount(fn)`) follows any active multi-stretch cue. Existing forms (`[7, 4]` and voice ids) work unchanged on all other cues.

### Waiting and going on

```js
const holdHeardAt = score.wait();                      // finish the count, then hold quietly on the chord
const resumeHeardAt = score.go();                      // go on at the next count of the vamp
const resumeSoon = score.go({ by: 'pulse' });          // or at the next pulse of the vamp
const resumeEbb = score.go({ by: 'pulse', at: 9 });    // in Ebb or Piet: resume on a specific 0-based pulse
```

During a stretch cue (`top-herring`, `top-mooring-noor`, `top-mooring-piet`, `top-ebb`, `heart-herring`, `heart-mooring-noor`, `heart-mooring-piet`, `heart-ebb`, or any later `top-*`), `wait()` finishes the count that is playing and then holds: the tune stops, the band keeps the pulse quietly on the chord it is on, and the count does not advance. In Ebb — both in the `'ebb'` stretch (`unit: 1`, `noVamp: true`) and in standalone Ebb cues (`learn-ebb`, `ebb-held`, `ebb-certain`) — and in chapter four's standalone `piet36` cues (`learn-mooring-piet`, `mooring-piet-certain`, `mooring-together`, `mooring-piet-remade`, `mooring-foot`), `wait()` holds at the grain of a single pulse with no vamp at all: notes whose written length ends at the hold die naturally into the room, any crossing sustained note fades gently (`tau = 0.14 s` for Ebb's hum and flute; `tau = 0.075 s` for Piet's bowed solo viola), and `go()` resumes right away (`+40 ms`). Passing `{ at }` (0-based pulse since cue start or stretch start, clamped never past the held step) lets the game resume on the exact pulse the player is in: in Ebb, if she hung before a breath had begun and its hum or flute already started and faded during the wait, resuming at that breath's start pulse begins the hum or flute again whole rather than as a remainder; mid-note hangs in both Ebb and Piet resume at her pulse with `resumeTies` taking up any crossing sustained note (hum, flute, solo viola, or horn) while plucked cello, marimba, foot, and rope are never struck a second time for the same pulse. `clock()` stands still while waiting and also reports `resumeSince` (the clamped 0-based pulse since cue start that `go()` resumed on, or `null` if no resumed wait is pending). In count-vamp stretches, `go()` continues from the count where it stopped at the next count (default) or pulse (`{ by: 'pulse' }`) of the vamp, shifting every later join and ending by the exact time waited. On return from a reached hold, any sustained notes that would still be sounding at that step in an unwaited performance are taken up again softly from their written place for the rest of their written length, and the one count (or pulse in Ebb and Piet) she comes back on speaks in full at memory 0 (no note lost to forgetting, no memory hesitation or dimming on either new onsets or resumed ties); forgetting resumes normally on the next count or pulse. Struck or plucked notes (marimba, piano, plucked cello, bare foot, rope) are not struck again, and cancelling a pending wait before the hold starts lets crossing notes ring on without triggering a return count. Both return when the hold or going-on will be heard on `performance.now()` (or `null` if not applicable). `wait()` holds before a count or pulse if called at least `50 ms + score.latency()` before its `heardAt`; later than that, that count or pulse finishes and the hold starts on the next one — except at the start of an Ebb breath (`p % 9 === 0` in `ebb45` cues and the `'ebb'` stretch), where `wait()` catches a not-yet-started (`>= 4 ms` away) or just-started (`< 0.10 s` / quarter-pulse old) breath-out pulse and holds on it directly, and `go()` early-cancels down to `12 ms` before the hold so a late release of Space never produces a false start or double start of the hum.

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
- `clock()` adds `phase` (0 to 1 through the pulse), `period` (seconds per pulse, `0.4 / rate`), `rate`, `waiting`, `nextPulseAt` (audio clock), `nextPulseHeardAt`, `nextFiveAt` and `nextFiveHeardAt`. During a stretch cue (`top-herring`), `clock()` also carries `stretch`, `stretchIndex`, `count`, `of`, `countPhase`, `countSeconds`, `countHeardAt`, `nextCountHeardAt`, `waitPending`, `waitHeardAt`, `resumeHeardAt`, `waitedSeconds` and `vampPhase`, with `period` and `rate` giving the active stretch's own speed. Use it for anything drawn every frame.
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
| French horn | The lower the note, the later it speaks. |
| Viola | Late by the size of the shift, slightly sharp when it goes up. |
| Voice | Waits for air. High notes need more of it. |
| Marimba | Right hand leads left. The arms tire over a stretch. |
| Second organ | Does what the first organ did, a moment later. |

The band pushes on through the first half of a harmony and eases through the second. What remains is a few milliseconds of tired hands. `human` in a cue scales all of it. The playing differs from visit to visit; pass `visit: 7` to repeat one.

`setMemory` works on top of that. As it rises the music comes apart in order: first the notes between, then the figure, then the tune's passing notes. The low notes and the first and last note of each phrase of the tune are never lost, so the count can always be found. Players hesitate by a few hundredths of a second at most, and the sound moves further off.

## The tune and the chords

The composition of Laying Out came from the outside musician's answer in `design/gemini-music/`, and the developer chose it by ear. The other six phrases follow the same answer, cut to each section's own count.

Four chords, always in this order, under everything:

**Am9, Fmaj7, D6/9, G6/9**, and round again.

In Laying Out they take two elevens: Am9 and Fmaj7 in the first, D6/9 and G6/9 in the second. The bass plays A2, F2, D2, G2 and is struck again wherever a group of the figure starts. The note A fits all four. That is why the solo's one note can stay still while the ground moves.

**The figure** of Laying Out, half a count to a note. A star is a whole count.

| Division | First eleven | Second eleven |
|---|---|---|
| `5+6` | A3 E4 B4 C5 B4 E4 A3 E4 E4\* F3 C4 A4 C5 A4 E4 F3 C4 E4 A4 E4\* | D3 A3 F♯4 A4 F♯4 E4 D3 A3 F♯4\* G3 D4 A4 B4 A4 E4 G3 D4 G4 E4 D4\* |
| `7+4` | A3 E4 B4 C5 B4 E4 A3 E4 B4 E4 A3 E4 C5\* F3 C4 A4 E4 F3 C4 A4\* | D3 A3 F♯4 A4 F♯4 E4 D3 A3 F♯4 A3 D3 A3 F♯4\* G3 D4 B4 E4 G3 D4 G4\* |

In `5+6` the groups are 3, 2 and 3, 3 counts. In `7+4` they are 3, 2, 2 and 2, 2.

**The tune** of Laying Out, the same in both divisions. Counts 1 and 11 are empty.

| Eleven | On count 2 | 4 | 5 | 6 | 9 |
|---|---|---|---|---|---|
| 1 | E5 (2 counts) | C5 (1) | B4 (1) | E5 (3) | C5 (2) |
| 2 | F♯5 (2) | E5 (1) | D5 (1) | E5 (3) | B4 (2) |

**The other six.** One round of the section's count to a chord, four rounds to a phrase. The number after a note is its length in pulses; the bars divide the chords.

| Section | Instrument | Pulses to a round | Am9 \| Fmaj7 \| D6/9 \| G6/9 |
|---|---|---|---|
| Herring | clarinet | 13 | C5 3, D5 3, E5 3, G5 3, rest 1 \| E5 6, D5 3, C5 3, rest 1 \| D5 3, B4 3, A4 3, E5 3, rest 1 \| D5 6, B4 3, A4 3, rest 1 |
| Mooring (Noor) | French horn | 12 | A3 2, E4 1, G4 2, rest 1, B3 2, E4 1, G4 2, rest 1 \| A4 2, rest 1 (pulse 14 empty), C4 2, rest 1, F3 2, rest 1, A3 2, rest 1 \| F♯4 2, D4 1, A3 1, D3 2, F♯3 2, rest 1, A3 2, B3 1 \| D4 2, B3 1, G3 1, G2 2, B3 2, rest 1, D4 2, E4 1 (stage ending: D4 1, E4 2 fading over held G6/9) |
| Mooring (Piet) | solo viola + plucked cello (chapter 4); viola (whole tune) | 36 (chapter 4) / 12 (whole tune) | Chapter 4 (Version T): 4 eight-pulse viola figures (pulses 5–36) against 6-pulse damped cello figures (Am9 12, Fmaj7 12, D6/9 6, G6/9 6), with horn fifths across every sixth pulse when Noor is present. Whole tune: C5 4, D5 4, E5 4 \| E5 4, C5 4, A4 4 \| D5 4, F♯5 4, E5 4 \| D5 4, E5 4, G5 4 |
| Ebb | closed-lips hum + low marimba + wooden alto flute (chapter 5); voice (whole tune) | 45 (five nines, chapter 5) / 9 (whole tune) | Chapter 5 (Version V, "Five Against Nine"): one closed-lips hum per nine (C4, A3, A3, G3 for 5 pulses each, silent in nine 5), low felt-muffled marimba cycling in fives across all 45 pulses (bare A–E in nine 5), rising wooden alto flute on every breath-in (pulses 6–9, 15–18, 24–27, 33–36, 42–45). Whole tune: A5 3, G5 2, rest 4 \| E5 5, rest 4 \| F♯5 3, E5 2, rest 4 \| D5 3, B4 2, rest 4 |
| Reeds | marimba | 11 | C5 1, E5 1, G5 2, E5 1, C5 1, B4 2, C5 1, E5 2 \| E5 2, C5 1, A4 1, C5 2, E5 1, C5 1, A4 2, rest 1 \| D5 1, F♯5 1, E5 2, F♯5 1, E5 1, D5 2, B4 1, D5 2 \| E5 2, D5 1, B4 1, D5 2, E5 1, D5 1, B4 2, rest 1 |
| The Holding | second organ | 10 | E5 5, C5 3, B4 2 \| C5 5, A4 5 \| D5 5, B4 3, A4 2 \| B4 3, G4 2, A4 5 |

A section heard alone has only its own phrase. `rehearsal`, `performance` and `flood` play all seven end to end, twice, and end on one pulse of Am9: 44 + 52 + 48 + 48 + 36 + 44 + 40 = 312, twice, and 1 is 625 pulses (4:10), the same as the solo and the wait. The clarinet, the viola and the voice join the second organ in the last phrase, and its last five pulses are left to that organ alone. The second time, Noor and Piet play together and the clarinet goes along under the voice. In `flood` the phrases run from the last section to the first.

### The shape of Laying Out

Eight elevens and then round again: two full, with the viola and the voice joining; two quieter; two full, without the voice; two soft, without the tune. The tune starts at once, because the dances on the stage last 27 and 19 counts. `intro: 2` in a cue puts two soft elevens in front, as in the sketch.

### Arrangements

```js
createScore({ arrangement: 'band' })    // the default: the outside musician's second sketch in its own sounds
createScore({ arrangement: 'piano' })   // the same notes, with the recorded piano on the tune
```

In the game this is the line `const LED_BY = 'band'` near the top of `play/src/sound.js`. The shop tape is a piano in both. `'old-piano'` and `'old-organ'` play the tune and chords from before (`TUNE` and `FIELDS` in `score.js`); nothing uses them.

In `'band'` the marimba has the figure, the first organ plays a chord where each group starts (and sparse posts under Mooring), the bass clarinet carries the low notes in Laying Out and Herring, the clarinet has the tune in chapters one and two, the French horn carries Noor's line in Mooring, chapter four's Mooring (Piet) uses the remade solo viola (`band-soloviola`) and damped thumb-plucked cello (`band-cello`) with Noor's bare foot and falling rope in the same hall room, and chapter five's Ebb uses the remade closed-lips hum (`band-hum`, `band-humlow`, `band-hum2`), wooden alto flute (`band-altoflute`), and felt-muffled low marimba (`band-ebbmarimba`). Each note was made by the sketch's own program at the length it is played. If the score needs a new note or length, run `tools/need.mjs` and then `samples/make-band.py`.

The material was checked against existing music on 29 December (`design/tune-check/`): the tune is in none of the open indexes of melodies searched, the low figure parts from its two nearest relations on the fourth note, and nothing needs changing. Music since about 1920 is in no open index, so for that the check rests on what the checker knows. The four-chord loop itself is common property.

## What comes round again

The chords and the tune come back on purpose. As written, Laying Out comes round every eight elevens (70 seconds); only the players' touch and timing differ. Under the other six phrases two things change:

- `turn`: every so many pulses, each part changes one inner note of its figure. The order comes from the visit.
- `rest`: in the reading cues, each player sits out for about 20 s now and then. Whoever has the tune does not.

## The eleven, both ways

`score.cue('laying-out-certain', { eleven: 'both' })`, or `score.setEleven(mode)` while it plays. Three things mark the division: the chord changes, a low note falls, and the figure starts again from the bottom.

- `'5+6'` (default): on 1 and 6.
- `'7+4'`: on 1 and 8.
- `'both'`: the band stays in five and six, while soft footfalls walk seven and a low tone goes down over four.

The tune is the same in all three, so only the ground under it tells which division it is. The tape is always five and six.

`setEleven` lasts until `setEleven(null)`.

## API

| Call | Effect |
|---|---|
| `createScore(options)` | `arrangement` (see above), `recordings` (as for `loadRecordings`, ready before the first key press), `volume`, `muted`, `voices`, `memory`, `memorySeconds`, `cues`, `visit`, `pauseWhenHidden` (default true), `onEnd(cueId)`, `onNote(note)`, `warn` |
| `unlock()` | Creates or resumes audio. Call it in a click or key handler. Earlier calls are remembered. |
| `cue(id, { from, now, eleven, tape, memory, rate, post, wrist, loop, hold42, stopAfter })` | Crossfades on the next "one" of a five, at most 2 s away. `laying-out-certain` and `-remade` wait for the end of the eleven if Laying Out is already playing (at most 8.8 s); `clock().started` is false until then. From silence it starts after half a second, with somebody breathing in, a stool or a switch. With `now` it starts at once, or on the next pulse. `rate` scales the cue's pulse clock (default from the cue table, `1` for chapter one). On chapter four's Piet cues, `post` (`'foot'`, `'rope'`, or `'none'`) chooses Noor's post markers and `wrist` (`true` or `false`) chooses whether pulse 36 is completed or left empty. On chapter five's `learn-ebb`, `loop` (e.g. `9`, default `null`) repeats that many pulses from `from`; `stopAfter` (positive integer pulses from `from`, default omitted) stops a looping round cleanly at its own last pulse instead of striking the next breath (on mid-tune `learn-ebb` endings it places one soft low marimba root close before the 2.6 s room tail, while pulse 45 stays open and `ebb-held` ends bare; omitted leaves the cue looping as before); on `ebb-certain`, `hold42` (default `0`; `3` on the stage showing) inserts a quiet hold of that many pulses after pulse 41 before the final breath-in rises. |
| `setVoices(array)` | For each voice: `true` recovered or restored, `'remade'`, `false` absent, `'still'` left. |
| `setMemory(0..1)` | 0 certain, 1 uncertain. |
| `setTape(0..1 or null)` | Overrides every cue's tape. `null` gives it back. |
| `setFocus(i or null)` | Brings one voice forward. |
| `onPulse`, `onCount`, `clock`, `measure`, `lead`, `leadEnd` | See "The clock". |
| `wait()`, `go({ by, at })` | For stretch cues (`top-herring`, `top-mooring-noor`, `top-mooring-piet`, `top-ebb`, `heart-*`, and later `top-*`) and pulse-waitable chapter four (`piet36`) and chapter five (`ebb45`) cues (`learn-mooring-piet`, `mooring-piet-certain`, `mooring-together`, `mooring-piet-remade`, `mooring-foot`, `learn-ebb`, `ebb-held`, `ebb-certain`): finishes the current count (or pulse in Piet/Ebb) and holds quietly on the chord (or in silence with no vamp in Piet/Ebb) without advancing; `go()` resumes in time on the next count (default) or pulse (`{ by: 'pulse', at }`, immediately `+40 ms` when there is no vamp), taking up any tied sustained notes softly for the rest of their written length and playing the one return count or pulse in full (no memory forgetting, dimming, or hesitation on that step, resuming normal memory on the next). Both return the `performance.now()` time when heard. |
| `latency()` | Seconds between asking for a sound and hearing it. Ask for a sound that belongs on a beat at least this long before the beat, with `heardAt`. |
| `pause()`, `resume()` | Finishes the round of five, lets the room go quiet, then stops. Resumes on the next one. `pause({ now: true })` stops where it is and resumes from the same place: the game uses this. |
| `sound(kind, { surface, level, delay, heardAt, stop })` | `heardAt` (on `performance.now()`) is when it should be heard; without it, as soon as possible, which is one output delay late against the picture and the music. One sound: `foot` (`lino`, `stone`, `boards`, `wet`), `bare-foot` (Noor's flat bare sole slap and hollow sprung-floor thud in the band's room, three micro-variations), `rope` (braided hemp coils falling onto sprung boards in the band's room, two micro-variations), `patten`, `knuckle`, `chair`, `breath`, `switch`, `phone` (synthesised twin-gong studio telephone bell, two strokes and a tail across a room; `{ stop: true }` damps it cleanly when answered, and `pause()` silences it cleanly), `tram-door` (pneumatic door shut), `tram-leave` (traction rail roll and fade), `ship-horn` (container ship's deep pneumatic air horn: 95.5 and 96.3 Hz twin pipes plus a 120.2 Hz chime pipe, off concert pitch, with air-valve rush, pitch scoop and sag, and wet quay slaps), `hum` (Berit humming "one, one two, one two three" on low A3 with closed-mouth vocal formants and breath). All single sounds go through the score's room, volume, mute, pause and hidden-tab gate; `phone`, `ship-horn` and `hum` accept `{ stop: true }`. |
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
| `laying-out-certain`, `-remade` | Laying Out by the band. Remade: the figure stops after seven, and a chord is held for the last four |
| `short-count` | One soft warm wooden organ tone (`band-organ` filtered at 560 Hz): one note, rest, two notes, rest (same 0.4 s pulse clock and A4 notes) |
| `shoal` | Casimir's version: clarinet squared to twelve, a kick drum, played by a machine |
| `herring-certain`, `-remade` | Thirteen counts of Herring (39 pulses) with a cadential third bar (D6/9 to G6/9), three empty thirteenth pulses, a final resolving Am9 chord and silence. `herring-certain` runs at `rate: 1.101` (14.17 s for the thirteen counts) with clarinet, bass clarinet, organ, marimba pulse and viola. `herring-remade` ("The Answered Line") runs at `rate: 0.734` (21.25 s, half as long again) as a full variation: viola and clarinet trade a new 2+1 melody in call and response and join in harmony at each bar ending, over a continuous one-pulse marimba arpeggio, a walking bass clarinet and half-bar organ posts, ending on the same resolving Am9 chord. |
| `top-herring` | The piece so far in one unbroken cue (47.64 s danced, plus final chord and room tail): Laying Out (`laying-out`, 34 counts at 0.8 s, settling on Fmaj7), the getting up (`rise`, 5 counts at 1.227 s over D6/9 to G6/9 with a breath pulse before Herring), and Herring (`herring`, 13 counts at 1.090 s ending on Am9 and silence). Supports `wait()`/`go()` in all three stretches and `{ memory: 'follow' }`. |
| `count-lost` | Every recovered voice right, none agreeing on where one is |
| `rain-square` | Cold outdoor rain on cobbles and distant harbour air (no musical voices). Asking for it while it is already playing does nothing. |
| `learn-herring-rain` | `learn-herring` (`cut: 0.42`) with the same rain going on under it, for the rounds on the square. Entering from `rain-square`, restarting a round with `{ from: 0, now: true }`, or leaving back to `rain-square` hands the rain bed straight over without a dip while the music stops as written; `'off'` fades rain and music out together. |
| `table-tap`, `table-keys` | Noor's 24 horn onsets on dry knuckles alone (silent on pulse 14, no accompaniment); Laying Out's rhythm on fingertips |
| `exercise-book` | Piet's viola line on chime bars, played by a child |
| `heart-herring`, `heart-mooring-noor`, `heart-mooring-piet`, `heart-ebb` | One stretch of `top-herring`, `top-mooring-noor`, `top-mooring-piet`, or `top-ebb` alone, for the pass by heart: the same tune, tempo and ending, following `score.wait()` and `score.go()` in the same way. |
| `top-mooring-noor`, `top-mooring-piet`, `top-ebb` | The runs from the top in chapters three, four, and five: `top-mooring-noor` adds Noor's 24 counts after Herring; `top-mooring-piet` continues from Noor's final pulse into Piet's 18 counts of 2 pulses (36 pulses, Version T with horn and bare foot); `top-ebb` continues directly from Piet's pulse 36 into Ebb's 45 pulses (Version V, open breath-in ending), with pulse-grain silent `wait()`/`go()` inside Ebb. |
| `mooring-noor-certain`, `-remade` | Twenty-four counts of Noor's half (48 pulses) from pulse 0 with no introduction: French horn over sparse first-organ posts (no marimba motor, both silent on pulse 14). `mooring-noor-certain` runs 19.2 s at `rate: 1` and finishes on D4 to E4 over a fading G6/9 chord, then the room and silence. `mooring-noor-remade` ("The Rope Song") runs 22.8 s on the dance's tempo map (counts 9 to 17 at two thirds speed, returning to full speed on count 18): the organ posts hold counts 1 to 7 and let go permanently on count 8, while the solo French horn sings a full 32-note variation through the slow stretch and both low floor drops (D3 and G2) to a fading E4, then the room and silence. |
| `learn-mooring-noor` | Loops Noor's 48-pulse horn line and sparse organ posts from pulse 0, following `setMemory` (anchors stay while passing notes thin out). Pass `{ from: 0, now: true, rate: 0.75 }` for the four learning rounds (25.6 s a round) and `{ from: 0, now: true, rate: 1 }` for the full-speed half and post (19.2 s a round). Sets `cut: 0.42`: when replaced or turned `'off'`, the old layer starts no new notes after the call and lets what is sounding go cleanly over 0.42 s without a click, while the new layer speaks after 60 ms instead of waiting for the next slow pulse. |
| `learn-mooring-piet` | Loops Piet's 36-pulse Version T cycle (solo viola four eights over damped thumb-plucked cello sixes, with Noor's bare foot on pulses 1, 9, 17, 25, 33 when `post: 'foot'`, default) from any `from`, at `rate: 0.75` or `1`, following `setMemory` by T's keep weights, with `cut: 0.42` and pulse-grain silent `wait()`/`go({ by: 'pulse', at })`. |
| `mooring-piet-certain`, `-remade` | Piet's 36-pulse half on the stage (no introduction, room tail and silence after). `mooring-piet-certain` defaults to `{ post: 'none', wrist: false }` (T's alone form: solo viola and cello, pulse 36 empty). Pass `{ post: 'rope', wrist: true }` when Noor's half was remade: the rope falls on pulse 1 and the plucked cello completes pulse 36 on D3 (no horn). `mooring-piet-remade` defaults to `{ post: 'rope', wrist: false }`: its own remade viola and cello tune, rope on pulse 1, pulses 29 to 36 slowed to two thirds speed (`tempoMap`), empty pulse 36. |
| `mooring-together` | Piet's 36-pulse stage form with Noor present (T's `together_wrist` by default, `{ post: 'foot', wrist: true }`): solo viola, plucked cello, horn fifths across every sixth pulse, bare foot on 1, 9, 17, 25, 33, completed on pulse 36 (cello D3 + horn D4). Pass `{ wrist: false }` for T's `together_empty`. |
| `mooring-foot` | Noor's bare foot alone on the 36-pulse loop (pulses 1, 9, 17, 25, 33, `cut: 0.42`), on the score's clock in the band's room, with no musical voices. |
| `mooring-certain`, `mooring-remade` | Whole-tune 48-pulse Mooring cues (Noor's French horn and Piet's band viola over sparse organ posts), unchanged for later chapters. |
| `ebb-hum`, `ebb-held`; `learn-ebb`, `ebb-certain`, `ebb-remade` | Chapter five (Ebb, Version V, "Five Against Nine", `pulses: 45` on all except `ebb-hum`). `ebb-hum`: wrong-way-round corridor hum (4 pulses tone, 5 pulses silence across C4, A3, A3, G3, looping on 36 pulses), far along in the room (`level: 0.56`, `fade: 1.2`, `cut: 0.08`), audible even across a brief corridor walk and cutting cleanly on `'off'`. `ebb-held`: lying down, very low solo G3 hum (`band-humlow`) looping on 9 pulses (`cut: 0.42`, supports `wait()`/`go()` and `stopAfter` with a bare room tail). `learn-ebb`: 45-pulse loop from any `from`, at `rate: 0.75` or `1`, with `{ loop: 9 }` to repeat one nine and `{ stopAfter: N }` to end after `N` pulses without starting the next breath (placing one soft low marimba root close on mid-tune stops, leaving pulse 45 open), `cut: 0.42`, following `setMemory` and pulse-grain `wait()`/`go()`. `ebb-certain`: 45 pulses once on stage (Sunniva's hum in front, low felt marimba in fives, rising wooden alto flute on breath-in, quiet silent-voice fifth nine ending open on E4, room tail and silence); accepts `{ hold42: 3 }` for the stage showing's three-pulse hold on her hands. `ebb-remade`: two closed-lips voices a pulse apart (Sunniva and Berit) over remade marimba and alto flute, nines 2 and 5 at two thirds speed (`tempoMap`, 21.6 s), room tail and silence. |
| `reeds-certain`, `-remade` | Marimba and up to two others. Remade starts from one note and spreads. |
| `the-five` | The five alone |
| `holding-certain`, `-remade` | The five, its phrase of the tune, and a low note that moves with the chords. Remade: the low note comes up from nothing over about four minutes. |
| `inward-wing` (also `inward-wait`) | The five and the solo's count over the slow chords, 625 pulses, no tape |
| `inward-solo` | The solo's one note. Recovered voices enter one by one between groups 17 and 23 and leave the same way. |
| `change-1` to `change-5` | The scene changes: the five on one organ, one harmony. Every fifth five is empty, for KNEE's count or its absence. In `change-5` the chord moves once, after 30 s. |
| `learn-…` | See "Learning cues" |
| `rehearsal`, `performance`, `flood` | All recovered voices, and the whole tune. A section marked `'remade'` plays its remade variation (for Herring, a 4-bar 2+1 clarinet setting of its remade line; for Noor, her 32-note solo horn variation with the organ letting go on count 8). `flood` brings them in over about 3 min 30 s, the Holding first, and plays the phrases from the last section to the first. |
| `room-sparse`, `room-warm`, `threshold`, `ground` | For reading |
| `left`, `off` | See above |

- Cues for one named part (`only` in the table) play it whatever `setVoices` says.
- `rehearsal`, `performance`, `flood`, the reading cues and the `learn-` cues follow `setMemory`. The others do not.
- After the solo cues reach 625 pulses the players stop, `onEnd` is called and the room stays on until the next cue.
- An unknown id falls back to a cue with the same first word, or to `room-sparse`, with one console warning.

To add one: `score.defineCue('kitchen', { like: 'room-sparse', voices: 3, order: [3, 5, 0], tape: 0.6 })`, or add a row to `CUE_TABLE` in `score.js`. The comment above the table explains every field. `turn` and `rest` keep it from looping. `plan`, `each`, `intro` and `tunes` choose where the chords come from and who has the tune. `rate` scales a cue's clock (default `1`, 150 pulses/min); chapter one keeps `rate: 1`. `cut` (default `0`, set on `learn-herring`, `learn-herring-rain`, `learn-mooring-noor`, `learn-mooring-piet`, and `mooring-foot`) stops an outgoing layer from starting any new note after the call, fades what is sounding over that many seconds when replaced or turned `'off'`, and lets the replacing cue start after 60 ms rather than waiting for the old layer's next pulse. Each bed part (`bed`, `tram`, `rain`, `people`) is managed on its own bus: when a new cue keeps a bed part that is already running in the outgoing layer, that part is handed over without being cut or restarted, gliding only if its level changes, while any bed part the new cue drops fades out with the old layer.

## Recordings

In `samples/`, as MP3 inside scripts so that they load from a page opened as a file:

- `chapter1.js` (5.5 MB): recorded piano, first organ, pedal, clarinet, viola and marimba. It also loads `band.js` (1.5 MB), the sketch's own notes and room.
- `company.js` (0.5 MB): recorded second organ. It also loads `band-company.js` (5.1 MB, 294 takes), the band's notes for the other six sections, including chapter three's French horn (`band-horn`), three extra Mooring organ chord takes, seven takes for the remade Herring and Mooring (Noor) variations, 58 takes for chapter four's Mooring (Piet) Version T (32 `band-soloviola`, 25 `band-cello`, 1 `band-horn` D3), and 63 takes for chapter five's Ebb Version V (17 `band-hum`, 2 `band-humlow`, 3 `band-hum2`, 32 `band-altoflute`, 9 `band-ebbmarimba`). Both `chapter1.js` and `company.js` are loaded by `play/src/sound.js`; chapter one's `band.js` does not load them.

In `'piano'` the bass clarinet and Noor's voice 2 line use the recorded clarinet notes played lower (and sparse recorded organ chords under Mooring). A recording may also be `{ data, cents }`, where `cents` says how far out of tune it is, and a list under one pitch goes from soft to loud.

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
| `call-five`, `call-six` | A woman, bored and exact, saying "five" and "and six" | 2 or 3 takes each. Wired as optional triggers on pulses 0 and 10 of `tape-laying-out` (in both legacy and `'band'`/`'piano'`), silent until recorded and added to `samples/chapter1.js`. |
| `breath`, `chair`, `page`, `switch`, `thump` | A breath in before playing, a wooden chair, a page, a lamp switch, a heel | 3 to 6 takes each, optional |

Record as WAV, 44.1 or 48 kHz, mono, close, in a quiet room. Leave breath and creak in. Start each file within 5 ms of the sound, because the engine places the start of the file on the beat. Do not add reverb or compression. Levels are matched automatically: held tones by loudness, single sounds by peak.

## Previews

In `preview/`, as the game plays them. BAND is the default, PIANO the other arrangement.

- `0-tram-pulse-lost-BAND`: the tram.
- `1-shop-tape-ruths-piano-both`: the cassette in the shop.
- `2-learning-it-BAND`, `-PIANO`: the first count, from unsure to sure. The chords move to five and six at 0:52 or soon after.
- `3-wrong-count-BAND`, `-PIANO`: five and six, then seven and four.
- `stage-0-placing-into-the-dance-BAND`: from the placing (here at a memory of 0.3) into the dance, which comes in at 0:26.
- `stage-1-restored-BAND`, `stage-2-remade-BAND`: the dances on the stage. If Laying Out is left, the stage has no music.
- `stage-3-her-hands-short-count`: the last thing heard in chapter one.
- `5-whole-tune-BAND`: all seven phrases, 4:10.
- `chapter2-from-the-top-BAND`: `top-herring`, the piece so far in one cue. Laying Out, the getting up from 0:27.4, Herring from 0:33.5, the last chord at 0:47.7.
- `chapter2-from-the-top-three-waits-BAND`: the same with three waits: from 0:11.3 for three counts, from 0:32.2 for two, from 0:44.9 for four.
- `stage-herring-restored-BAND`, `stage-herring-remade-BAND`: `herring-certain` and `herring-remade` as recut to the thirteen counts, 14.2 s and 21.3 s to the last chord.
- Chapter three jobs in `tools/jobs.json` (`six_mooring-noor-certain`, `six_mooring-noor-remade`, `six_learn-mooring-noor-slow`, `six_learn-mooring-noor-full`, `six_table-tap`, `six_mooring-certain`, `ch3_ship-horn`, `ch3_hum`, `ch3_piece-so-far`): render Noor's French horn stage, remade, learning, knuckle, duet, harbour-sound and piece-so-far previews with `tools/render.cjs` or `tools/render-ws.cjs`.
- Chapter four jobs in `tools/jobs.json` (`six_mooring-piet-certain`, `six_mooring-piet-certain-remade-noor`, `six_mooring-together`, `six_mooring-together-empty`, `six_mooring-piet-remade`, `six_learn-mooring-piet-full`, `six_learn-mooring-piet-slow`, `six_mooring-foot`, `top_mooring-piet`, `heart_mooring-piet`): render Piet's Version T learning, stage, remade, foot-alone, run-from-the-top, and by-heart cues.
- Chapter five jobs in `tools/jobs.json` (`six_ebb-certain-v`, `six_ebb-certain-hold42`, `six_ebb-remade-v`, `six_learn-ebb-full`, `six_learn-ebb-slow`, `six_learn-ebb-one`, `six_ebb-hum-v`, `six_ebb-hum-loop`, `six_ebb-held`, `top_ebb`, `heart_ebb`, `ebb_wait-full-1`, `ebb_wait-empty5-1`, `ebb_wait-empty9-1`, `ebb_wait-full-075`, `ebb_wait-empty5-075`, `ebb_wait-empty9-075`, `ebb_learn-three-waits`, the eight `five_end_*` round-ending jobs, and the eight `five_late_*` breath-start wait jobs): render Ebb's Version V stage, remade, learning, corridor hum, held, run-from-the-top, by-heart, pulse-wait, `stopAfter`, and late-release cues.

Kept from earlier rounds and no longer what the game plays: `g-laying-out-piano` and `g-laying-out` (the trials the choice was made from), `c-`, `a-`, `b-` and `old-laying-out`, and the numbered files without BAND or PIANO. The trials come from `pieces.js`, which is not in the game.

To make them again, and to measure them, see `HANDOFF.md`.
