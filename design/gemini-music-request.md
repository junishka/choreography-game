# Request to an outside musician (Gemini or any other)

Paste the text under "Request" and attach the files under "Files to attach". Everything is in this repository.

## Files to attach

From `score/preview/`:

- `old-laying-out.mp3`: the music the player complained about.
- `a-laying-out.mp3` and `b-laying-out.mp3`: two new attempts at the same passage.
- `5-whole-tune-all-seven.mp3`: all seven parts together, if the tool takes a fourth file.

If the tool cannot take audio, send the text alone and skip part 1 of the request.

## Request

This is music for a small story game. A dancer goes round a harbour town collecting the remembered parts of a dance piece that was cancelled on its opening night twenty years ago. Seven people each remember one section. As she recovers a section, its music comes back.

The music is played by code in the browser, not recorded, so that sections can be added, thinned out and worn down as the player goes. It belongs to the minimalist tradition: a steady pulse, short repeating figures, patterns that grow by adding on. The player said two things about it: "why has the music no tune?" and "the style isn't quite working".

What cannot change:

- The pulse is 150 a minute. One count is two pulses, 0.8 seconds.
- Seven voices, one per section: organ, clarinet, bass clarinet, viola, a wordless voice, marimba, a second organ. A piano is heard on an old rehearsal tape.
- The first section, Laying Out, is built on a bar of eleven counts. The music divides it five and six. One character wrongly remembers it as seven and four. The player has to be able to hear both divisions.
- It must be original. Do not quote or imitate any existing piece or any named composer.

Give me four things.

1. Listen to the attached files. Say plainly what you hear in the old one and why a listener might not want to stay with it: tune, harmony, tone, space, sameness. Then say which of A and B is stronger and what you would change in it.

2. Write Laying Out so that it can be typed into code. A cycle of four to eight chords with its bass. An eleven-count figure that outlines the chords, once divided five and six and once seven and four. A slow tune over the top that someone could hum afterwards. Give notes as names with octave numbers (C4, E flat 5) and lengths in counts, in a table.

3. One long tune in seven phrases, one phrase per section, so the whole tune is only heard when all seven sections are back. Mark which phrase is Laying Out's.

4. An arrangement for about three minutes: which voice takes what, when each comes in, where it grows, where it is quiet, where it stops.

If you can make audio, add a one-minute sketch of Laying Out. We would use it as a reference to match.

Everything else is yours.

## What to send back

Paste the answer, as it comes, into a file in `design/` or into the chat. The tables go straight to whoever is working on `score/score.js`.
