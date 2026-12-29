# Second pass: NVIDIA GEM-X

`motion/motion.json` is the first pass (`motion/motion.before-gemx.json`, made by the scripts one folder up) with the direction of every bone replaced by NVIDIA GEM-X's tracking of the same footage, then settled (step 5). Seen from the front the first pass matched the footage, but it guessed depth and turns: limbs passed through the trunk and the shoulders ended a full turn away from the hips. GEM-X follows the body through time and does better on both.

Nothing heavy is stored here. The GEM-X code (github.com/NVlabs/GEM-X, Apache 2.0), its models (`nvidia/GEM-X` on Hugging Face, NVIDIA Open Model License, about 7 GB), the person detector, the SOMA body files and the footage live outside the repository, in `~/marking-tracking/` on the Mac where this was run. `fetch_gemx.sh` lists the downloads.

## Steps

1. `find_cuts.py` samples the recording at the footage's own 25 pictures a second and reports the camera cuts. `shots.json` holds the seven shots as picture ranges; they line up with the seven `segments` of the motion file. Motion time = recording time + 1.85 s.
2. `cut_shots.sh` writes one clip per shot, every footage picture once, labelled 30 a second (GEM-X normalises to 30).
3. `gemx_worker_fast.sh "1 2 3 4 5 6 7"` tracks each shot with `gemx_hybrid.py` (person detector through Core ML, picture models on the graphics chip, last step on the processor, camera mode `static`), then `gemx_points.py` turns each result into joints plus skin landmarks (nose tip, ears, heels, toe tips; `gemx_landmarks.json`). About 0.3 s a picture on an M2 Max. Settings: `gemx-test.yaml`.
4. `to_game.py motion/motion.before-gemx.json motion/motion.gemx.json shot1.points.npz:27 shot2.points.npz:925 shot3.points.npz:1039 shot4.points.npz:1773 shot5.points.npz:1854 shot6.points.npz:2311 shot7.points.npz:2398` writes the second pass as the tracker gives it (not kept in the repository).
5. `settle.py motion/motion.before-gemx.json motion/motion.gemx.json motion/motion.json` writes the game's file. It removes the tremble, plants the feet again and hands floor work back to the first pass (below).
6. `full_metrics.py old.json new.json` compares two motion files (twist of the chest against the hips, turning, shakiness, sliding of planted feet). `full_check.py` renders the footage with the tracker's lines beside both files as stick figures.
7. `walk_seam.py motion.json start:n` plays a walk cycle the way the walking game does (`LOOP` in `play/src/body.js`) and measures the jolt at its loop point; `walk_seam.py motion.json first last` ranks the cycles in a stretch. The footage has two stretches of plain walking and the game uses both: 41.3 to 43.2 s (1.25 m/s) is her walk (`LOOP`), and the entrance at 3.3 to 4.9 s (about 0.85 m/s, half-metre steps) is her slow walk for carrying (`SLOW`). Any change to `motion.json` moves the walk, so run this again afterwards, and keep the cycle inside one shot. The branch cured the jolt by choosing these cycles, not by changing the file, and on the settled file they are smoother still: the walk's loop point averages 11.7 m/s2 against 11.3 for the rest of the cycle, the slow walk's 9.2 against 6.0.

## What the converter keeps and what it takes

- From the tracker: the direction of every bone, and where the head faces.
- From the first pass: the format, the bone lengths, the finger, pointing and confidence tracks, and the frames with no footage (the first 2.9 s).
- Her place on the stage comes from whatever bears her weight in the first pass. A foot that is on the floor there takes that foot's exact place and angle, and the knee bends to reach; without this, planted feet slide.
- One rotation per shot lays the camera's axes over the stage's.

## What settling does

The tracker does not know where the floor is. Seated cross-legged (30 to 34 s, and after the way down at 114 s) it held her up to 13 cm off the boards on her toes, and in the floor work around 65 and 70 s the hands she stands on hung 12 to 34 cm in the air. None of the figures in `full_metrics.py` show this.

- Weight on a hand or the seat: where the second pass hovers there, the first pass takes over whole, a third of a second in and out. That is 30.0-35.3, 36.3-37.0, 64.6-67.6, 69.3-72.4, 72.8-74.4, 76.0-76.9, 100.6-101.3 and 114.3-123.0 s. The script prints the list.
- Two of those hand-backs are placed by hand, because where the rule put them showed (`BY_HAND`, `HEAD` and `LEGS` at the top of `settle.py`; found by Gemini, `design/gemini-review/motion-joins.md`, J05 and J15). At 37.2 s the rule handed back across a third of a second in which the first pass's hips stand still and then turn 130 degrees in seven frames, and its ears turn against her body: she is handed back five frames sooner and her head six frames before that. The hips' fastest turn in a frame went from 21 degrees to 14 (the second pass by itself: 13), the ears' from 39 to 12. At 123.0 s she sits still and the passes put her crossed foot 20 cm apart, so it slid at a metre a second: the legs alone are now handed back over three seconds (frames 3706 to 3796), and the foot's fastest is 28 cm/s where the first pass's own is 23. Nothing above her hips moved there. With the three tables empty the script writes the file as it was before, byte for byte. The frames the walking game takes (103 to 138, 1260 to 1296, 3810 to 3858) are untouched.
- Tremble: bone directions are averaged only where the second pass shakes more than the first at that moment. Directions, not places, so turns keep their speed.
- Feet: a foot at rest in the first pass takes its exact place for longer, and is let go more slowly.

Shakiness, first pass, second pass, settled (m/s2): wrists 20.9, 23.4, 21.6; ankles 10.4, 13.2, 11.1; head 9.9, 11.4, 10.6. What is left over the first pass is mostly limbs that now really travel in depth. A foot at rest in the first pass moves at 0.3, 1.6, 0.9 cm/s on average. The 90th percentile of sliding in `full_metrics.py` does not come down (68.9, 84.0, 87.5): it counts every foot near the floor, and toes that held still under a hovering seat were in the second pass's figure and are gone from this one.

## Known limits

- The tracker jitters in very fast floor work (around 65 s); the first pass is used there.
- The camera's focal length is assumed, and camera pans within a shot are not corrected.
- Hands are not tracked separately; the wrist's turn comes from the body model.
