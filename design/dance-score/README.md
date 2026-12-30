# The score of the dance

The whole of `motion/motion.json` written down: 3905 frames, 30 a second, 130.2 seconds. Inward **is** this dance, in this order. `mapping.md` says which chapter has which part.

The sheets (`shot-1a.jpg` to `shot-7b.jpg`) have a figure every half second. Upper row from the front, lower row from the side with the audience to the left. Red is the dancer's left arm and leg, blue the right. A pink ground means that the tracking there is below 0.7.

How to read the table:

- **Left** and **right** for travel are the audience's. For arms, legs and turns they are the dancer's own.
- **Level** is from the height of the pelvis: standing above 0.7 m, low from 0.3 to 0.7, floor below 0.3. A deep lunge can count as low.
- Turns are counted from the hips and shoulders. They are good to about a quarter when upright and less when folded over or on hands and feet.
- **Tracking** is the mean confidence, 0 to 1, and then the frames below 0.7.
- The descriptions are read from stick figures. A dancer should check them against the moving picture.


## Shot 1: frames 0 to 1164, 0.0 to 38.8 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 1 | 0 to 80 | 0.0 to 2.7 | Stands almost in profile, facing the audience's right, left heel lifted, head a little bowed, arms hanging. | **THE BEGINNING. STILL** (0 to 78) | standing | on the spot | 0.99 |
| 2 | 81 to 160 | 2.7 to 5.4 | Walks to the right: three slow half-metre steps (left, right, left), and closes the right foot. |  | standing | 1.6 m, to the right | 0.99 |
| 3 | 161 to 254 | 5.4 to 8.5 | Slides the right foot through and lowers over a bending left knee, right arm trailing behind, left hand reaching down until it is about 35 cm from the floor; sweeps forward at the bottom. |  | standing > low | about the same place (0.5 m of path) | 1.00 |
| 4 | 255 to 396 | 8.5 to 13.2 | Rises, left arm straight up, and turns to face front-left. The left arm folds very slowly down over the head while the right forearm comes in at the waist. | **STILL** (283 to 396) | standing | about the same place (0.4 m of path) | 0.94 |
| 5 | 397 to 478 | 13.2 to 16.0 | Arm gestures on the spot: across the body, both to the side, both framing the head; then the arms drop and the body swings round to the right. |  | standing | about the same place (0.6 m of path) | 0.85; below 0.7: 417 to 419 |
| 6 | 479 to 602 | 16.0 to 20.1 | Rounded over, facing right, hands gathered at the ribs; the hands sink very slowly. | **STILL** (479 to 602) | standing | on the spot | 0.98 |
| 7 | 603 to 755 | 20.1 to 25.2 | On the left leg, lifts the right leg straight out behind and tips the chest forward over it: a long balance, foot at 1.1 m, left arm bent and hanging. | **BALANCE, STILL** (659 to 755) | standing | about the same place (0.3 m of path) | 1.00 |
| 8 | 756 to 821 | 25.2 to 27.4 | Swings the leg down and through and takes two steps to the left, right and left, the second becoming the turn. |  | standing | 0.7 m, to the left | 1.00 |
| 9 | 822 to 884 | 27.4 to 29.5 | Spins to the right on the left foot, first with the free leg thrown back and both arms flung high, then dropping into a bent knee. | **TURN** (822 to 892, about 2 1/4) | standing | about the same place (1.4 m of path) | 0.99 |
| 10 | 885 to 954 | 29.5 to 31.8 | Both arms up, legs crossed, back to the audience: the knees open and she goes straight down to sit cross-legged (893 to 910), folds over with her hands at her feet (912 to 937), and comes up sitting with the arms open. | **DESCENT. SEATED** from 904 | standing > low > floor | on the spot | 0.43; below 0.7: 908 to 954 |
| 11 | 955 to 1049 | 31.8 to 35.0 | Sits, back to the audience, holding the open arms; sweeps the left arm down, back and overhead; draws the left knee up and sends that leg out behind. | **SEATED. STILL** (955 to 981) | floor | on the spot | 0.52; below 0.7: 955 to 1037 |
| 12 | 1050 to 1089 | 35.0 to 36.3 | Comes up on to the right knee, arms overhead, then leans back away from the raised arms. | **FLOOR** (knee) | low | 0.7 m, to the right | 0.67; below 0.7: 1052 to 1060, 1079 to 1087 |
| 13 | 1090 to 1164 | 36.3 to 38.8 | Folds down over the shin with the hands on the floor, turns round to the left on hands and feet, comes up through a kneeling lunge and is standing in a wide lunge, right arm high, at the cut. | **FLOOR**, then the rise. **TURN** (1093 to 1137, about 1) | floor > low | 0.8 m, to the right | 0.86; below 0.7: 1107 to 1115 |

**CUT between frame 1164 and frame 1165 (38.8 s).** The place on the floor jumps by -1.9 m across and -0.3 m in depth. The pose is close (low lunge to standing), so this can be joined by moving the dancer. The game does, inside chapter two: `JOIN` in `play/src/rise.js`.

## Shot 2: frames 1165 to 1301, 38.8 to 43.4 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 14 | 1165 to 1224 | 38.8 to 40.8 | Turns left in a deep step with the arms whipping overhead, stops upright, left forearm held out in front. | **TURN** (1166 to 1211, about 1 1/2) | standing | 0.4 m, to the left | 0.72; below 0.7: 1170 to 1183, 1222 to 1223 |
| 15 | 1225 to 1301 | 40.8 to 43.4 | Walks to the right with long strides, a step every 0.6 s, arms swinging. A walk, not a run. |  | standing | 2.5 m, to the right | 0.82 |

**CUT between frame 1301 and frame 1302 (43.4 s).** The place on the floor jumps by +0.2 m across and -0.1 m in depth. Hardly a cut: the same walk goes on.

## Shot 3: frames 1302 to 2182, 43.4 to 72.8 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 16 | 1302 to 1406 | 43.4 to 46.9 | Two more strides to the right and stops at the far side. On the spot: small rises and sinks, the arms changing places with each. |  | standing | 0.6 m, to the right | 0.99 |
| 17 | 1407 to 1471 | 46.9 to 49.1 | Winds up and turns left on the right foot with the left knee raised; drops low; comes up and kicks the right leg above the waist, left arm high. | **TURN** (1415 to 1461, about 1 1/3) | standing | about the same place (1.0 m of path) | 0.99 |
| 18 | 1472 to 1589 | 49.1 to 53.0 | Goes back to the left across the floor: lunge, step, a small hop with the left knee up and left arm high, a deep landing; folds sideways and straightens. | **SMALL JUMP** (1521 to 1528) | standing | 2.9 m, to the left | 0.96; below 0.7: 1571 to 1576 |
| 19 | 1590 to 1659 | 53.0 to 55.3 | Reaches the right arm forward and up, kicks the left leg high, turns round to the right with the right knee lifting in front. | **TURN** (1626 to 1659, 1) | standing | 0.6 m, to the left | 0.97 |
| 20 | 1660 to 1719 | 55.3 to 57.3 | Travels on to the left: a low open step, a small spring, a low crossed step, both arms wide. | **SMALL JUMP** (1679 to 1687) | standing | 1.4 m, to the left | 0.98 |
| 21 | 1720 to 1827 | 57.3 to 60.9 | A long lunge on the left leg, right leg stretched behind, the arms pulling to opposite ends; leans over the front knee, first one arm high, then the other; the right leg leaves the floor behind. | Nearly still (1730 to 1745) | standing | about the same place (0.8 m of path) | 1.00 |
| 22 | 1828 to 1923 | 60.9 to 64.1 | Balances on the left leg with the right leg behind, rises to the ball of the foot, drops, and spins to the right with the right knee lifted. | **BALANCE. TURN** (1866 to 1917, nearly 3) | standing | about the same place (1.9 m of path) | 0.98 |
| 23 | 1924 to 2015 | 64.1 to 67.2 | Sinks into a very deep lunge with the right arm up, puts both hands down, swings the left leg up behind, turns over her own supporting arm to a crouch with one hand down. | **FLOOR** (hands and feet). **TURNS** (1924 to 1955 and 1985 to 2008, 1 each) | low | 0.8 m, to the right | 0.86; below 0.7: 1982 to 1997 |
| 24 | 2016 to 2075 | 67.2 to 69.2 | Springs up from the crouch and spins to the right, standing, right knee lifted, arms round. | **TURN** (2016 to 2099, about 3 with the next) | low > standing | 0.7 m, to the right | 0.97 |
| 25 | 2076 to 2182 | 69.2 to 72.8 | Drops to one knee, hands down, left leg up behind; goes over the arm again to a kneel, a crouch turning, and up to a bent stand. | **FLOOR** (hands, knees). **TURNS** (2124 to 2147 and 2156 to 2182, about 3/4 each) | low > floor > low > standing | 0.6 m, to the right | 0.86; below 0.7: 2116 to 2130 |

**CUT between frame 2182 and frame 2183 (72.8 s).** The place on the floor jumps by +0.2 m across and +0.2 m in depth. The pose jumps from a crouch turn to both arms up: something is missing.

## Shot 4: frames 2183 to 2279, 72.8 to 76.0 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 26 | 2183 to 2279 | 72.8 to 76.0 | Begins standing with both arms up and is on the floor half a second later: sits with folded legs, bows over them, lifts the right arm, folds the arms round the head. | **DESCENT. SEATED** from 2195 | floor | about the same place (0.6 m of path) | 0.40; below 0.7: 2183 to 2192, 2197 to 2279 |

**CUT between frame 2279 and frame 2280 (76.0 s).** The place on the floor jumps by -1.8 m across and +0.2 m in depth. Seated on both sides, so it joins well if the place is moved.

## Shot 5: frames 2280 to 2827, 76.0 to 94.3 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 27 | 2280 to 2339 | 76.0 to 78.0 | Seated, one knee up; tips on to the hands, slides the left leg out, comes up through a kneel to standing. | **SEATED** to 2303, then the rise | floor > low > standing | 0.5 m, to the left | 0.94 |
| 28 | 2340 to 2399 | 78.0 to 80.0 | Runs to the right, turning half round as she goes, arms wide; gathers in a low step. |  | standing | 2.2 m, to the right | 0.99 |
| 29 | 2400 to 2459 | 80.0 to 82.0 | A leap off the left foot, back arched, left leg flung up behind to head height, both arms up; lands on one leg folded right over with hands near the floor; unrolls and goes on two steps. | **THE BIG JUMP** (2409 to 2419) | standing | 2.2 m, to the right | 0.91 |
| 30 | 2460 to 2561 | 82.0 to 85.4 | At the right side: arms whip up, right leg flicks behind; steps back in and spins to the right on the right foot, the left leg opening out behind. | **TURN** (2507 to 2560, about 2 1/4) | standing | 0.9 m, to the left | 0.99 |
| 31 | 2562 to 2657 | 85.4 to 88.6 | Wide low steps side to side, then round to the left with the arms close. | **TURN** (2613 to 2657, about 2) | standing | 0.5 m, to the right | 0.97 |
| 32 | 2658 to 2744 | 88.6 to 91.5 | Bends, stretches into a long diagonal with the right arm high, stops with folded arms, stretches again, swings round low. | Nearly still (2680 to 2695) | standing | 1.3 m, to the left | 0.96 |
| 33 | 2745 to 2827 | 91.5 to 94.3 | A low, wide side lunge, sitting back in the hips; from it, right arm pointing ahead, rises and moves to the right. |  | low > standing | 1.4 m, to the right | 0.99 |

**CUT between frame 2827 and frame 2828 (94.3 s).** The place on the floor jumps by -0.5 m across and +0.3 m in depth. Both low and bent; joins fairly well if the place is moved.

## Shot 6: frames 2828 to 2932, 94.3 to 97.8 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 34 | 2828 to 2932 | 94.3 to 97.8 | Two preparing steps, a run across to the left (two metres in one second), a high jump with the head thrown back; lands on hands and one foot. | **JUMP** (2891 to 2906, 0.5 s, the longest in the air) | standing > low > standing | 2.6 m, to the left | 0.78; below 0.7: 2847 to 2858, 2924 to 2932 |

**CUT between frame 2932 and frame 2933 (97.8 s).** The place on the floor jumps by +0.9 m across and -0.3 m in depth. From hands and foot on the floor to standing: the getting up is missing.

## Shot 7: frames 2933 to 3904, 97.8 to 130.2 s

| No. | Frames | Seconds | What the body does | Marks | Level | Travel | Tracking |
|---|---|---|---|---|---|---|---|
| 35 | 2933 to 3009 | 97.8 to 100.3 | On the spot: down (2953), up with the right arm high (2969), down with a hand at the floor (2991), up with both arms high (3008). | **PART TURN** (2957 to 2976, about 3/4) | standing > low > standing | about the same place (1.3 m of path) | 0.98 |
| 36 | 3010 to 3112 | 100.3 to 103.8 | The same again, larger: down (3030), up into a long lunge with the right arm high (3060), down over the front leg (3092), and up. |  | low > standing | 0.9 m, to the left | 0.94 |
| 37 | 3113 to 3183 | 103.8 to 106.1 | Straight up, right arm high, then upright steps on the spot: together, left knee up, step, step. |  | standing | 0.4 m, to the left | 0.99 |
| 38 | 3184 to 3247 | 106.1 to 108.3 | Drops the chest straight down and lets it come up, left arm bent in the air beside the head; stands. | Nearly still (3212 to 3235) | standing | about the same place (0.4 m of path) | 0.95 |
| 39 | 3248 to 3323 | 108.3 to 110.8 | Right leg swings up in front, falls into a big low run to the right with a turn to the left, both arms whip up, and stops. | **TURN** (3282 to 3312, 1) | standing | 3.0 m, to the right | 0.99 |
| 40 | 3324 to 3412 | 110.8 to 113.8 | Bows to a flat back and stays (3335 to 3350); walks a small circle to the right, still bowed. |  | standing | 0.5 m, to the right | 0.86; below 0.7: 3349 to 3365 |
| 41 | 3413 to 3611 | 113.8 to 120.4 | Straightens for an instant, spirals to the floor in half a second, sits with crossed legs, folds forward over them with the forearms reaching along the floor, and stays. | **DESCENT. SEATED** from 3427 to the end. **THE LONG STILLNESS** (3451 to 3667) | standing > floor | about the same place (0.3 m of path) | 0.80 |
| 42 | 3612 to 3724 | 120.4 to 124.2 | Still folded; then the head comes up, the back unrolls, the arms come in and then lift. | **SEATED** | floor | on the spot | 0.81 |
| 43 | 3725 to 3904 | 124.2 to 130.2 | Sitting upright, facing the audience. The arms open slowly, left high, right low and wide; the head turns to the front. | **SEATED. STILL** (3721 to 3904). **THE END** | floor | on the spot | 0.96 |

## The marks in one place

- **The beginning:** frame 0, standing still for 2.6 seconds.
- **Seated or lying down on the floor:** 904 to 1049, 2195 to 2303, 3427 to the end. Nobody ever lies flat.
- **On hands, knees or one knee:** 1050 to 1157, 1932 to 2027, 2077 to 2167, 2911 to 2932.
- **Descents:** 893 to 910; 2183 to 2195; 3413 to 3427. Each takes about half a second, and each ends in a cross-legged seat or close to it.
- **Rises from the floor:** 1050 to 1164 and 2296 to 2325.
- **Jumps:** 1521, 1679 (both small), **2409**, **2891**.
- **Turns of about one or more:** 822, 1093, 1166, 1415, 1626, 1866, 1924, 1985, 2016, 2507, 2613, 3282.
- **Stillness of half a second or more:** 0 to 78, 283 to 396, 479 to 602, 659 to 755, 955 to 981, 3451 to 3667, 3721 to 3904.
- **Cuts:** 1165, 1302, 2183, 2280, 2828, 2933.
- **Worst tracking:** 908 to 1037 (mean 0.36, and 0 for part of it) and 2197 to 2279 (mean 0.37). Both are seated passages, so the shapes there are partly the tracker's guess. The last seated passage is good: 0.7 to 1.0.

Short passages of under 2 seconds are kept where a clear action, or a cut, would otherwise be hidden in a longer one.
