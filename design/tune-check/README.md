# The tune against existing music

To-do 4 of `HANDOFF.md`, 29 December 2026. Gemini (`gemini-4-neon-xhigh`, through the Antigravity command line) was given `score/score.js`, `score/README.md`, the composing notes and two previews, and asked whether Laying Out, its low figure or the six other tunes resemble a published piece closely enough that a listener would name it or a rights holder could object. [report.md](report.md) is its report, kept as it wrote it.

The report was asked for under the rule as it stood that morning, that no real artist or work is named in any file. So it calls every existing piece "Candidate A", "Candidate B" and so on, and gives database entries by number. The key to those labels, the list of every search with what it returned, and the request itself are on the developer's Mac beside the repository, in the folder `marking-tune-check-names/`. The rule has since been reworded; whether the key may come in here is for whoever keeps `score/` to say.

## What it says

- Nothing needs changing before the game is shown.
- The tune's ten notes, and its first six, are in none of the 1.5 million openings of the open catalogue of historical music it searched. The first five notes alone are a common cell (47 openings have them at pitch); the nearest is a madrigal about four hundred years old that goes its own way at the sixth note.
- The low figure's first three notes (root, fifth, ninth, in even notes) are how a well-known 1983 guitar part and a 2014 film cue also begin. Both turn back to the fifth on the fourth note, where this one goes up to the third. Different chords and metre.
- The six other tunes: short modal lines; nothing closer than a common Baroque falling sequence in The Holding.
- Its own figure for how sure it is, "about 80 to 85 percent", is an opinion, not a measurement.

## What was checked before this was pushed

By the Claude session on the Mac that ran the job.

- **Its reading of the notes.** The tune (`TUNE_SEVEN[0]`), the low figure (`FIGURE`) and the chords in section 1 of the report are what `score/score.js` holds.
- **Five of its searches, run again.** Same counts each time: the ten notes by interval 0; the first six notes 0; the first five at pitch 47; the first five by interval 353; the low figure's first six 0.
- **Candidate S.** The entry exists and opens with those five notes. One slip in the report: it calls the piece Dorian; the catalogue lists it as Aeolian.
- **Candidate A.** A published tablature of that guitar part gives root, fifth, ninth, fifth, third, ninth, fifth, ninth. So "three notes, then they part" is right.
- **Names.** `report.md` was searched for every title and name in the key. None is in it.

Not checked: what it says from memory about the other candidates' notes; its searches of the chant and folk-tune indexes; what it says it heard in the two previews.

## Two things for the developer

1. **The band's sound.** Under Candidate G the report says the band's instruments (a marimba pulse, clarinets, viola, organ, a wordless voice) come "straight from" the family of one well-known 1976 ensemble work, with no note or rhythm in common. A line-up cannot be owned, but the rule here also says nobody is imitated, so it is the developer's to judge by ear.
2. **What no search covers.** Pop, film, game and library music since about 1920 is in no open index of melodies, and four sites refused automatic searches. For those the report rests on what the model knows. One more from the checker's own memory, not looked up: a 1970 film love theme in a minor key also rocks between the fifth and the minor third; its first two notes agree with the tune, the third does not, and its rhythm and harmony are different.
