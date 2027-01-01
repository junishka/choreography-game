# Chapter four's rounds: the music waits with her and takes a held note up again

1 January 2027, on the developer's word ("we can do that for the mean time"), after the cloud session's note that chapter four's rounds could wait as chapter five's do. Gemini (Neon XHigh, through the Antigravity command line, in the conversation that built T and V) made the change in one pass. **A proposal on a branch: it holds nothing up, and chapter four opens without it if so decided.**

## What it was, and what it is now

When she is late with a key in a round, the round waits for her.

- **On main:** the music is cut (the cue's 0.42 s release) and asked for again from the pulse she is on when she goes on. A viola note that was sounding is gone when the music returns, and the music is silent for 0.75 to 1.2 s after she moves again.
- **On this branch:** the score holds the music in silence on the next pulse (`wait()`) and goes on from the pulse she is on (`go({ by: 'pulse', at })`). A held viola note is taken up where it was; the plucked cello is never struck twice. The music is back 0.12 s after she moves again.

## Files

- `gemini-answer.md`: its report: what it changed, the game-side lines one by one, its numbers, and its verdict by ear on each pair.
- `pairs/`: the same wait both ways, twelve mp3s: `…_old` is main's cut and restart, `…_new` is wait and go. A wait in the middle of one of the viola's long notes, a wait on a pulse where only the cello plays, three waits in one pass; each at the sung speed (`_1`) and the learning speed (`_075`).
- `measured-from-the-mac/`: `drive4-probe.cjs` (chapter four's driver with a recorder; copy it into `play/tools/` to run it; `HANGS=2.5` makes every second key 2.5 s late), `jobs-from-the-mac.json` (the render jobs, with two of mine that ask for the cue the way the game does).

## The score (`score/score.js`, 20 lines)

Cues with `piet36` get what cues with `ebb45` have: `layer.waits`, `wait()`, `go({ by, at })`, a clock that stands still while waiting, `resumeTies` reading chapter four's notes. The fade of what is sounding at the hold is 0.075 s for these cues (0.14 s for the hum): Gemini's ear, "0.14 s dragged nearly a full pulse past the stop on the bright bowed solo viola". `clock()` gains one field, `resumeSince`. No take changed. The stretch `mooring-piet` in the runs from the top is untouched.

## The game's side: for the cloud session to merge, redo or refuse

`play/src/chapter4-rounds.js` only; every line is in `gemini-answer.md`. In short:

- `stop()`: a hang in a running round whose cue is playing asks the score to wait instead of cutting (`held4`); everything else (before her entry, no cue) still goes through `hush()`.
- `resume()` is new in `Round4`: when the score was waiting it asks `go({ by: 'pulse', at })` with the pulse she is on, and sets `this.go` and `this.half` from where the score says it goes on (`clock().resumeSince`). **This replaces `Phrase4.resume()`'s catch-up for that case with its own**, with the same limit (1.6 times the speed at most). Without a wait it calls `super.resume()`.
- `tick()` does not follow the music's count while it waits; the memory goes to 0 while it waits as it does while it is quiet.
- `finish()`, `mark()` and a new `leave()` clear an open wait (`unhold()`).
- The foot (`feet()`), the call before her entry and `again()` are as they were.

## Checked from here, once each, on the branch (main `7828bac` with the change on it)

- **Nothing else moved:** all 81 old render jobs, before and after: the same notes, the same sound within 2.3e-5. The samples are the same files.
- **A wait in a render, asked the game's way** (`from: 8`, rate .75, `post: 'none'`, two waits): the hold falls on the next pulse, it goes on from that pulse 0.07 to 0.1 s after `go()`, every note of the no-wait render is there once and only once, the viola's two-pulse note is taken up as a tie, no foot sounds. 0.2 s after the hold the level is 15 dB down, 1 s after 37 dB down: the cello and the room die away, nothing is chopped.
- **Gemini's twelve renders:** in the six new ones nothing is struck twice and the held viola notes come back as ties.
- **In the game, flat, windowless:** chapter four whole, Restore, every second key 2.5 s late, to the card in 215 s, `walked by itself []`, `errors []`. Against main, same run:

  | | main | branch |
  |---|---|---|
  | her place minus the music's, 1.2 s after a hang clears (pulses, two to a count) | 0, 0 | −0.04, 0, 0 |
  | silence after she goes on | 0.75 s, 1.22 s | 0.12 s, 0.12 s, 0.13 s |
  | the score says it is waiting, per hang | never | every time |

## Open, and not checked

- **While she catches up she is a little behind music that is already playing.** In the first second after a hang clears, her place was up to 0.28 of a pulse behind the music in one round and 0.5 of a pulse (a quarter of a count) in another, and level again by 1.2 s. On main there is no music to be behind in that second. Whether that reads as the music leading her is for an ear and an eye; if it does, the choice is to let the music come in a pulse later.
- **Nobody but Gemini has listened.** Its verdict: the new way is clearly better in the viola's long note, modestly better on the cello's pulse, much better with three waits, at both speeds. By the developer's rule of today its word on sound carries weight; the pairs are there for the developer's ear.
- **Skipping a round (M) or leaving it in the middle of a wait** was read, not played.
- **Press-once mode** was not played.
- Only four hangs a run could be read by the recorder (two came too close to the end of a round); the ordinary late player (`LATE=1`) hangs once for 0.2 s, which the score takes back without a gap (Gemini's run, not repeated here).
