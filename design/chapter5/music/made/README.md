# Chapter five: the cry, the lift's button, and a late release heard once

2 January 2027. Three points from Gemini's hearing of chapter five (`../heard/`), which the cloud session asked the score chat to take (mailbox, 03:07 UTC), and Gemini's first listen to the breath it had written unheard. Neon XHigh, through the Antigravity command line, in the conversation that built V. **A branch, `score/chapter5-made`, over main `534e54e`: two of the cloud session's files are in it.**

## The breath: heard, and left

Gemini heard the breath as applied (`score/chapter5-breath`, on main), alone, under the hum and with the six: "warm, near, unvoiced", heard as the count, no hiss. It changed nothing.

## The baby's cry (`MADE.cry`, `play/src/chapter5-air.js`)

It was four bursts of stacked sawtooth waves with a steady 13 Hz shake, and read as a synthesiser once it stood in quiet. It is rebuilt with the browser's own sound only (no recordings): one voice source with a rough catch at the start of each burst, a pitch that drifts and trembles from filtered noise and never from a steady wobble, breath noise through the same mouth as the voice, a newborn's formants, four bursts of different lengths with breaths between them, and the door and the corridor over all of it. Same call, `MADE.cry(K, t)`.

Measured here from `clips/cry-before.mp3` and `-after.mp3`: level the same (-38.3 and -38.2 dB), peak 0.080 to 0.069; over 2 kHz 1.5% to 0.1%; the gasp at once and the yell from about 0.6 s, done by 4.9 s (was still sounding at 5.4 s). The pitch, every 40 ms: before, each burst the same smooth arch, 410 up to 500 and down to 390 Hz; after, each burst different, between 370 and 590 Hz and never on a line.

## The lift's button (`MADE.click`)

New on main since `3471765` and never listened to. Gemini: sandy, with a small hollow "boop", and the release lost under the doors. Now a short press in and a lighter spring out 95 ms later. Measured: alone -54.6 to -60.1 dB with the peak nearly the same (0.069 to 0.061); with the doors, over 2 kHz 8% to 4%.

## A late release at the start of a breath: one start of the hum

As it was: space still down when the breath out begins; the hum was struck on the pulse; the game noticed half a pulse later and asked the music to wait; the hum faded; on her release it began whole again. Two starts.

Now the game tells the music a little before the pulse that she has not let go yet (`chapter5-phrase.js`), and the score can take a breath's first pulse back if it has not sounded or is younger than a tenth of a second (`score/score.js`: `isEbbBreathStart`, `wait()`, and a shorter margin in `go()` for cues that wait without a vamp). So the hum begins when she lets go, once.

**What that changes in play, and the cloud session should know it before merging:** a player who lets go up to half a pulse late was, until now, inside the grace and heard the hum on the pulse. Now the hum waits for them and begins on their release, up to about a quarter of a second later. Later than that is a hang, as before. In an on-time play through the first rounds here the hum came 0.1 s later twice (the driver lets go about 0.15 of a pulse after the beat).

The game lines, all in `Phrase5.go`, each with its reason, are in `gemini-answer.md` (two added lines that find the held space near the top of the breath in, one added branch that asks `wait()` without setting a hang, and `waitResume` kept only for a real hang or a release past the pulse).

## Files

- `gemini-answer.md`: its hearing and every change, as it wrote it.
- `clips/`: the cry, the click alone and with the doors, before and after (from `hear-made.cjs`); the lying down recorded from the game here with a late release, before and after.
- `late-release-renders/`: Gemini's eight render pairs, a hang of 0.1, 0.3, 0.6 and 2 s at the start of a breath, in the lying down and in a learning round.
- The tool Gemini worked by ear with is `../heard/measured-from-the-mac/hear-made.cjs`: the chapter's made sounds and breath rendered from `chapter5-air.js` without the game, in seconds, windowless.

## Checked from here, once each

- **The waiting cues in renders, before and after:** 34 jobs that wait or hold. 26 old ones the same, notes and sound (1.6e-5), chapter four's twelve among them. The eight new `five_late_*` differ as meant: at 0.6 and 2 s the first pulse of the breath was struck twice and is struck once; at 0.1 and 0.3 s it was struck on the pulse and is now struck at the release. The score change is inside `wait()` and `go()` only, so cues that never wait cannot move; for those I take Gemini's run (101 of 101 the same, 2.1e-5).
- **In the game to the end of `ebb-three`, a late player:** `walked by itself []`, `errors []`; her place against the music's median 0.03 in every round; in the lying down the music is at -75 dB all through the held breath and the hum begins once (it sounded at -22 to -30 dB for 0.6 s, fell, and began again). The same in `ebb-three`.
- **In the game, an on-time player, this build against main:** rounds the same length within 0.2 s, median 0.03; the music waited twice for a tenth of a second where it never waited on main (the change in play above).
- **In the game, the whole chapter, a late player, to the Restore ending** (so that the new cry and the lift's button run in the game itself): to the card in 461 s, `walked by itself []`, `errors []`; every round median 0.03 to 0.04; the cry sounds for 4.8 s in the quiet after the whole learning round, at -34 to -42 dB, and is gone.

## Not checked

- **Nobody but Gemini has listened** to the cry, the click or the late release. Six clips went to the developer.
- Press-once mode, the Remake ending and by heart were not played.
- Chapters three and four were not played: the shorter margin in `go()` applies to their waits too; their waiting renders are identical.
