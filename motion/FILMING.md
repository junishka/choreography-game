# Filming dance for the motion pipeline

What made footage track well or badly, learned from one 130-second clip (1366x628, 30 fps file, seven shots).
**Measured** = seen in that clip. **Advice** = sensible practice we have not tested here.

## The short version

1. Lock the camera on a tripod. One continuous take, no zoom, no pan, no cuts.
2. Film in 4K, 60 fps if you can, with a fast shutter (1/250 s or faster) and plenty of light.
3. Keep the whole body in frame with a small margin, floor included. The dancer should fill most of the frame height.
4. Wear something that contrasts with the background **and** has sleeves, legs and torso in different tones. Bare hands and feet.
5. Start each take with the 15-second calibration below.
6. If you can, run a second phone from the side at the same time.

## Size in frame

| Shot in our clip | Body height | Hand length | Frames with dependable fingers |
|---|---|---|---|
| Medium | about 460-510 px | about 50 px | 29-56 % |
| Wide | about 165-185 px | about 18 px | 2-7 % |

(Measured. "Dependable" = two separate runs of the hand tracker agree.)

- **18 px hands are useless for fingers.** 50 px is the bottom of the usable range.
- Aim for a hand of **100 px or more**, wrist to fingertip: a standing body of about 1000 px (Advice). In 4K, landscape, that leaves plenty of room to travel. In 1080p it means nearly filling the height.
- Wide shots also cost body accuracy: front-view error was about 4-5 cm against about 3-4 cm.
- Leave room for raised arms and for travel. Hands or feet leaving the frame are lost.
- Resolution only helps if it is real. Do not upscale, and send the original file, not a messaging-app or streaming copy.

## Blur, shutter, frame rate

Fast hands are where most of the detail went (Measured, medium shots):

| Hand movement per frame | Dependable fingers |
|---|---|
| under 3 px | about 60 % |
| 6-12 px | 48 % |
| 12-25 px | 34 % |
| over 25 px | 14 % |

- Blur comes from the shutter, not the frame rate. Set it by hand: 1/250 s minimum, 1/500 s for fast arms (Advice). More light is the price.
- Shoot 50 or 60 fps, constant frame rate (Advice). The game runs at 30, so this gives spare frames to smooth from.
- **Never convert the frame rate afterwards.** Our clip had been 25 fps and was padded to 30 with repeated frames. That put a small stutter into everything and needed special repair.
- Turn off slow-motion modes, "cinematic" blur, beauty filters and strong stabilisation (Advice).

## Clothing and background

- Black leotard on a mid-blue backdrop: the outline was clean. Contrast with the background worked.
- Black sleeves on a black torso: **bad**. When an arm crossed the body, only the bare hand showed which was in front. Hands behind the back were placed in front in several places and had to be corrected by eye.
- Best choice: torso, arms and legs in three clearly different plain tones, none matching the backdrop or floor (Advice). Even simpler: **left and right sleeves in different colours**, and the same for the legs. Mixed-up left and right limbs were a recurring error, worst in turns and when limbs cross.
- Fitted, not loose. No skirts, long loose hair or fabric over hands and feet.
- Hair up, so the head's direction stays readable.
- Plain backdrop, clear line where it meets the floor, no mirrors, nobody else in shot. Our first body mask caught on the dark skirting board.
- Even light from the front and both sides. Avoid hard shadows on the floor beside hands and feet.

## Camera

- Fixed tripod, about hip to chest height, level, square to the stage (Advice).
- Our source camera moved. We could undo it, but it added work and uncertainty.
- Every cut is a break in the motion: position jumps and cannot be smoothed. Seven shots meant six breaks. One full take is worth more than several pretty angles.
- Do not zoom during a take. Step back rather than using the ultra-wide lens.

## Movement that is hard to read

Film it anyway, but give it help: go slower once, or repeat it turned to another angle.

- **Folded forward, facing away.** The worst case. For about a second (30-33 s) head, arms and hips were all hidden and the pose is essentially a guess.
- **Seated or kneeling with back to camera.** Arms in front of the body disappear.
- **Rolling and low floor work.** Limbs overlap and shorten toward the lens. Do it side-on or at a diagonal, never with head or feet pointing at the camera.
- **Legs crossed, feet close together.** The tracker put one foot's toes on the other foot. Bare feet, with a different-coloured band on each ankle, should help (Advice).
- **Fast turns.** Facing can flip. Fast shutter and two-coloured sleeves help most.
- **Palm edge-on to the camera.** Palm up and palm down look alike. If a held hand shape matters, tilt it slightly toward the lens.
- **Hands touching, or a hand on the face or head.** The tracker swaps or loses them.
- **Supporting hands and knees.** Keep the contact point visible, so it is clear when weight goes on and comes off.

A side camera would settle most front-or-behind questions. The current scripts read one camera only, so it would be used for checking by eye at first.

## Start of every take (about 15 seconds)

1. Clap once, hands visible. This syncs a second camera or music.
2. Stand facing the camera, feet parallel, arms slightly away from the body, for 3 seconds. Gives scale and limb lengths.
3. Arms straight out to the sides, palms forward, fingers spread, 2 seconds. Then palms back, 2 seconds.
4. Make two fists, open, then point with each index finger.
5. Quarter turns: side, back, other side, front, holding 1 second each. Gives left/right and facing.
6. Walk to the front, back, left and right edges of the space you will use. Gives the floor.
7. Return to the middle, stand still 2 seconds, begin.

The current scripts do not read this calibration automatically yet. It gives whoever runs them known poses to set scale and check against.

End by standing still for 2 seconds before anyone touches the camera.

## Also useful

- Write down the dancer's height and which foot starts.
- Film each phrase twice: once full out, once at half speed. Use the slow one for hands and order of limbs.
- Leave 2 still seconds between phrases, for clean loop and cut points.
- Record a separate close take of hand shapes, forearm to fingertips filling the frame.
- Check the first take before going on: pause on a fast arm. If you cannot count the fingers, neither can the tracker.
- Agree with everyone in shot, in writing, on how the footage and the motion may be used.
