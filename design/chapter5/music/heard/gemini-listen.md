# Hearing chapter five as played

Listened in full to the `in5/` game recordings (both tracks together, music only, breath only, and all nine cuts) and checked the numbers with `in5/measure.py` and spectral measurements.

## 1. The breath against the music

In the learning rounds, the round with six, and lying down, the breath does not carry as the count while the hum is sounding: it sits 14 to 16 dB under the music on the breath out (`-38.8` to `-39.7 dB` against `-24` to `-26 dB`) and vanishes behind the closed-lips hum except in the quiet fifth nine (`2.1` to `2.3 dB` under) and on the breath in while lying down (where it is `1.8 dB` louder than silence). Worse, when heard exposed (in `first-bed-round-breath-only.mp3` and the ten seconds before `showing-remade-as-played.mp3`), the wide `Q = 0.9` filter sweeping up to `2100 Hz` puts 20% of its energy between `2` and `5 kHz`, which reads as surf or wind rather than warm chest and throat air.

This belongs in the game (`repo/play/src/chapter5-air.js`), not in the score. Having heard the two together, I still want narrower, lower bands and a lowpass ceiling plus about `+5 dB` on the breath so it sits roughly `9` to `10 dB` under the hum on the breath out and clearly present on the breath in, without hiss. I do **not** want Berit's own breath (`berit`) routed into the band's room: heard beside the pit, keeping her breath close and dry in front of the hall makes clear that it is inside her own chest, while only `sunniva` and `six` would gain from a light room send (`0.12–0.15` wet) if the score ever exposes a room input.

Exact lines for `repo/play/src/chapter5-air.js`:

Replace line 24 (`VOICES`):
```js
const VOICES = { berit: { lo: 480, hi: 1280, q: 1.9, level: .58, pan: 0, throat: 340, cap: 1850 }, sunniva: { lo: 360, hi: 980, q: 1.8, level: .36, pan: -.3, throat: 260, cap: 1500 }, six: { lo: 320, hi: 860, q: 1.2, level: .34, pan: 0, throat: 230, cap: 1400 } };
```

Replace lines 29–30 inside `Breath.make(K)` (adds the lowpass ceiling `this.lp` to remove `>2 kHz` surf hiss and lifts throat resonance gain from `.5` to `.85`):
```js
    this.a = c.createBiquadFilter(); this.a.type = 'bandpass'; this.a.Q.value = v.q; this.b = c.createBiquadFilter(); this.b.type = 'bandpass'; this.b.Q.value = 2.6; this.b.frequency.value = v.throat; this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = v.cap; this.lp.Q.value = .7; const low = c.createGain(); low.gain.value = .85; this.g = c.createGain(); this.g.gain.value = 0; const p = c.createStereoPanner(); p.pan.value = v.pan;
    this.src.connect(this.a).connect(this.g); this.src.connect(this.b).connect(low).connect(this.g); this.g.connect(this.lp).connect(p).connect(K.out); this.src.start();
```

Replace line 35 inside `Breath.at(...)` (keeps the exhale darker and the inhale cool without climbing into surf frequencies):
```js
    const g = way === 'out' ? Math.min(1, .25 + u * 14) * Math.pow(1 - u, 1.1) * .95 + .02 * (1 - u) : (.1 + .9 * Math.pow(u, .8)) * (1 - Math.max(0, u - .9) * 6) * .8, f = way === 'out' ? v.lo * (1.45 - .65 * u) : v.lo * 1.15 + (v.hi - v.lo * 1.15) * u;
```

## 2. The end of each learning round

Every single looping learning round (`ebb-held`, `ebb-one`, `ebb-two`, `ebb-three`, `ebb-four`, and the whole `ebb` round) strikes the next breath during the 2.4 s wait before `cue('off')` and chops it off mid-tone. That unwanted blast is often louder than the round itself (`ebb-one` `-23.1 dB` vs `-25.7 dB`, `ebb-two` `-21.3 dB` vs `-23.5 dB`, `ebb-four` `-22.6 dB` vs `-28.8 dB`, `ebb` `-24.1 dB` vs `-25.6 dB`), colliding with the ward buzzer after `ebb-two` and stepping right on top of the baby's cry after `ebb`.

This needed a joint mend in the score (`repo/score/score.js`, new `stopAfter` option with a clean 2.6 s room tail and a soft low marimba root close on mid-tune `learn-ebb` stops) and one line in the game (`repo/play/src/chapter5-phrase.js` line 112 passing `stopAfter: span` for `learn-ebb` and `ebb-held`, which `Held5` inherits). Both are mended in this pass.

## 3. The tune

The closed-lips hum (`C4, A3, A3, G3`) carries with warmth and presence over the felt marimba, and the contour across the four sung nines is clear even at learning speeds; `ebb-remade` with its second voice a pulse behind is the richest and most melodic stretch in the chapter. What was missing in the game recordings was the wooden alto flute's rising three-note answer on the breath in: in the learning rounds (`memory` starting at `0.45–0.50`), `keep: .48` on its first two notes caused the score to drop them so only a lone top note poked out, and in the stage cues (`ebb-certain`, `ebb-remade`) the flute at `.56` sat `1.5 dB` shy of `sketch/ebb-V.mp3` in the open fifth nine (`-33.2` vs `-31.7 dB`).

This belongs in the score (`repo/score/score.js`). Without changing a single note of Version V, I lifted the alto flute velocity multiplier from `.56` to `.68` (`+1.7 dB` on the flute alone, bringing the post-`hold42` fifth nine to `-31.66 dB` against the sketch's `-31.7 dB`) and raised `EBB_V_FLUTE` keep weights on the first two notes of each rise from `.48` to `.62` so the three-note answer speaks intact through learning rounds while still thinning under heavy forgetting (`memory >= 0.70`).

## 4. The seam from Piet's half into Ebb in the run from the top

In `run-from-the-top-seam-into-ebb.mp3`, the join at `0:21.8` from Piet's pulse 36 (`D3` cello + `D4` horn) directly into Ebb's pulse 1 (`C4` hum + `A2` marimba) works cleanly: the levels match (`-23.5 dB` in Piet's half against `-23.6 dB` in Ebb), the pulse does not hitch, and the colour change from bowed/plucked strings to closed-lips hum lands like a real next movement of the same piece. No change is needed in either the score or the game.

## 5. The two showings

In `showing-restored.mp3`, the three-pulse hold on her hands (`hold42: 3`, `423.2–424.7 s`, dropping to `-45.3 dB` mix / `-49.2 dB` music) feels poised and earned rather than broken, and with the alto flute lifted by `1.5 dB` in `score.js`, the rising `A3–C4–E4` answer out of that hold now carries the open ending cleanly. In `showing-remade-as-played.mp3`, the ten seconds of staging before the music (about five seconds of two people breathing together at `0:17–0:22`, then `ebb-remade` entering cleanly at `0:22.1` as Berit sets off) works well dramatically; its only weakness is the surf-like filter colour of the exposed pre-music breath, which belongs to `chapter5-air.js` (point 1 above), while the flute lift in `score.js` helps the slowed fifth nine at the end.

## 6. The opening and the first bed round

The opening rain (`-40.2 dB` RMS, peak `0.051`) sets a quiet, believable exterior, but the corridor hum (`ebb-hum`) was practically lost (`-41.6 dB` overall, `-36.7 dB` over its `1.2 s` sounding window, peak `0.052`) because `fade: 4` (`inTau = 1.33 s`) and `level: .47` kept it buried under footsteps before the door shut it off. I mended `ebb-hum` in `repo/score/score.js` (`level: .56, fade: 1.2`), raising the `1.2 s` corridor walk by `+8.2 dB` to `-28.5 dB` (peak `0.124`) while keeping it distant and reverberant when left running (`-24.45 dB` offline). Stepping from the breath-only first bed round (`ebb-bed`) to the hummed lying-down round (`ebb-held`) thirty-four seconds later is not a jolt at all — the dramatic contrast works, and `ebb-bed` will read much better once `chapter5-air.js` uses the warmer, louder breath settings from point 1.

## 7. Other catches

1. **The baby's cry (`sound5(w, 'cry')` in `repo/play/src/chapter5-air.js`, lines 52–55).** Built from stacked `sawtooth` oscillators with a `13 Hz` vibrato, it sounds noticeably electronic next to the acoustic band room and footsteps; once the stray C4 restart at the end of `ebb` is gone, it stands in quiet room air where that synth buzz is even easier to spot. Replacing it with a softer filtered formant vocal synthesis or a recorded take belongs to the game's side (`chapter5-air.js`), not the score.
2. **Short `full` hang blip in `ebb-held` (`round-lying-down.mp3`, `0:07.5–0:08.5`).** When the player is slightly late letting go of Space at the start of a breath, the G3 hum starts, fades over `0.14 s` as `wait()` engages, and restarts whole on `go({ by: 'pulse', at })` a second later. That is the intended behaviour from the second pass (a breath she had not started begins whole when she releases), and it keeps timing exact (`median 0.03` pulses), though it is audible as a quick double-start on very short hangs; worth keeping in mind if the game ever adds a tiny lead-in grace before calling `wait()`.
3. **Ward buzzer overlap (`ebb-two`).** In `in5/five-whole-as-played.mp3`, the two-tone ward buzzer collided with `ebb-two`'s stray A3 restart. Fixing point 2 cleared that clash completely.
