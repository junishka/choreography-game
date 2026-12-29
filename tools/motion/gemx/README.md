# Second pass: NVIDIA GEM-X

`motion/motion.json` is the first pass (`motion/motion.before-gemx.json`, made by the scripts one folder up) with the direction of every bone replaced by NVIDIA GEM-X's tracking of the same footage. Seen from the front the first pass matched the footage, but it guessed depth and turns: limbs passed through the trunk and the shoulders ended a full turn away from the hips. GEM-X follows the body through time and does better on both.

Nothing heavy is stored here. The GEM-X code (github.com/NVlabs/GEM-X, Apache 2.0), its models (`nvidia/GEM-X` on Hugging Face, NVIDIA Open Model License, about 7 GB), the person detector, the SOMA body files and the footage live outside the repository, in `~/marking-tracking/` on the Mac where this was run. `fetch_gemx.sh` lists the downloads.

## Steps

1. `find_cuts.py` samples the recording at the footage's own 25 pictures a second and reports the camera cuts. `shots.json` holds the seven shots as picture ranges; they line up with the seven `segments` of the motion file. Motion time = recording time + 1.85 s.
2. `cut_shots.sh` writes one clip per shot, every footage picture once, labelled 30 a second (GEM-X normalises to 30).
3. `gemx_worker_fast.sh "1 2 3 4 5 6 7"` tracks each shot with `gemx_hybrid.py` (person detector through Core ML, picture models on the graphics chip, last step on the processor, camera mode `static`), then `gemx_points.py` turns each result into joints plus skin landmarks (nose tip, ears, heels, toe tips; `gemx_landmarks.json`). About 0.3 s a picture on an M2 Max. Settings: `gemx-test.yaml`.
4. `to_game.py motion/motion.before-gemx.json motion/motion.json shot1.points.npz:27 shot2.points.npz:925 shot3.points.npz:1039 shot4.points.npz:1773 shot5.points.npz:1854 shot6.points.npz:2311 shot7.points.npz:2398` writes the game's file.
5. `full_metrics.py old.json new.json` compares two motion files (twist of the chest against the hips, turning, shakiness, sliding of planted feet). `full_check.py` renders the footage with the tracker's lines beside both files as stick figures.
6. `walk_seam.py motion.json start:n` plays a walk cycle the way the walking game does (`LOOP` in `play/src/body.js`) and measures the jolt at its loop point; `walk_seam.py motion.json first last` ranks the cycles in a stretch. The footage has two stretches of plain walking and the game uses both: 41.3 to 43.2 s (1.25 m/s) is her walk (`LOOP`), and the entrance at 3.3 to 4.9 s (about 0.85 m/s, half-metre steps) is her slow walk for carrying (`SLOW`). Any change to `motion.json` moves the walk, so run this again afterwards, and keep the cycle inside one shot.

## What the converter keeps and what it takes

- From the tracker: the direction of every bone, and where the head faces.
- From the first pass: the format, the bone lengths, the finger, pointing and confidence tracks, and the frames with no footage (the first 2.9 s).
- Her place on the stage comes from whatever bears her weight in the first pass. A foot that is on the floor there takes that foot's exact place and angle, and the knee bends to reach; without this, planted feet slide.
- One rotation per shot lays the camera's axes over the stage's.

## Known limits

- The tracker still jitters in very fast floor work (around 65 s).
- The camera's focal length is assumed, and camera pans within a shot are not corrected.
- Hands are not tracked separately; the wrist's turn comes from the body model.
