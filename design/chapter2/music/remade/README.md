# The remade Herring, two versions for the developer's ear

The developer, on hearing `score/preview/stage-herring-remade-BAND.mp3`: "Herring on stage remake. Could we have little more melody? It sounds quiet, like toned down." And the rule: a remade section is a variation with its own tune, never the certain one with notes taken out (`story/bible.md`).

Gemini (Antigravity, Neon XHigh) wrote two, as cues `herring-remade-a` and `herring-remade-b` in a scratch copy of the score. **Neither is in `score/` on main.** Nothing is built in until the developer chooses.

- `herring-restored.mp3`, `herring-remade-now.mp3`: what the game plays today.
- `herring-remade-A.mp3`: the clarinet alone keeps the tune, a new line of 23 notes that turns inside each count where the old one had one note a count; viola under it, marimba on the first and third pulse.
- `herring-remade-B.mp3`: viola and clarinet hand the tune to each other and end each bar together; the bass clarinet walks, the marimba plays every pulse, the organ is lighter.
- `gemini-answer.md`: both written out by pulse and player, its measurements, what it heard, and its choice (B). It also covers Noor's remade (`design/chapter3/music/remade/`) and says in a line each whether the five other remade cues keep the rule.
- `candidates-score.patch`: the scratch score against main's `score/` (without the twelve recorded notes it adds; `tools/need.mjs` and `samples/make-band.py` make them again).

## Measured from the Mac

- Same speed, same 40 pulses, last chord 21.25 s after the first note, silent by 26.1 s: as today's remade. Nothing in the game needs to change for either.
- The three thirteenth counts are empty in both (no note starts on them, none is held into them; 16 to 20 dB under the counts before).
- Every note is in its chord; no second, seventh or tritone between clarinet and viola.
- Level: A and B -20.8 LUFS; the restored cue -20.6; today's remade -19.5. So today's is not quieter than the restored one: what reads as "toned down" is that it has the restored tune at two thirds speed, over organ alone, with no viola or marimba.
- Instruments: those of `herring-certain` (clarinet, viola, bass clarinet, marimba, first organ). No horn.
- 54 other cues play the same notes and sound as on main with the patch applied.

Not checked: nobody but Gemini has listened; neither has been played under the dance; the tunes have not been searched for likeness (to do for the one chosen).
