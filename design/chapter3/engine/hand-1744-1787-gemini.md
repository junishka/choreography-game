# Frames 1744 to 1787: Does the dancer draw her own hand back?

**Verdict: Yes.** Across frames 1753 to 1769 the dancer actively flexes her outstretched right elbow from straight (178 deg) to tightly folded (63 deg), drawing her right hand inward to her own chest as she rises onto a straighter leg and rotates her torso nearly half a turn. Nothing pulls the hand outward and it does not drop limp at her side; it visibly withdraws into her own body before unfolding upward on the opposite side from frame 1770 onward. The chapter's turn holds, and we proceed to build chapter three.

## Contact sheets made and looked at

Two four-angle contact sheets of the painted bare figure (`who=bare`, `src=/gemini/r28-chapter3/repo/src/figure.js`, every third frame from 1740 to 1788, `turns=200,290,90,340`):

- `out/hand-1740-1761.jpg` (`out/hand-1740-1761.json`): frames 1740, 1743, 1746, 1749, 1752, 1755, 1758, 1761
- `out/hand-1764-1788.jpg` (`out/hand-1764-1788.json`): frames 1764, 1767, 1770, 1773, 1776, 1779, 1782, 1785, 1788

View orientation of the four columns during the hold (frames 1740 to 1755):

- `turned 200`: front view (her face and chest are towards the camera; her extended right arm goes to the viewer's left; her raised left arm goes straight up).
- `turned 290`: front-right three-quarter view, looking almost straight down the line of her extended right arm.
- `turned 90`: back-left side view.
- `turned 340`: back view during the hold, becoming her front view from frame 1773 onward once her torso has turned nearly 180 degrees.

(Cross-checked against `given/hand-1740-1785-three-sides.jpg` and exact 3D joint positions/angles read from `repo/motion/motion.json`.)

## What each arm and the body do, frame by frame

| Frames | Right arm (the held wrist) | Left arm (the raised arm) | Torso and legs |
|---|---|---|---|
| **1740 to 1752** | Held fully straight out to her right side at shoulder/chest height (elbow 177 to 178 deg through 1751, 174 deg at 1752; hand y 1.25 to 1.29 m; hand-to-chest distance 696 to 676 mm). Slowest and steadiest between 1746 and 1752 (hand speed 0.54 to 0.59 m/s, drifting gently back in z by ~10 cm from 1746 to 1752). Clearly readable as an arm resting on or held by a partner's hand. | Straight up overhead (elbow 170 to 176 deg; hand y 1.72 to 1.74 m; hand-to-chest ~664 mm). | Wide low lunge: left knee bent (~129 to 131 deg), right leg extended behind (~143 to 147 deg), pelvis low (y 0.745 to 0.749 m). Front faces `turned 200`. |
| **1753 to 1758** | **Withdrawal begins here** (slightly earlier than 1758): the right elbow starts bending visibly at 1753 to 1755 (170 -> 159 deg) and reaches 137 deg by 1758. The right hand pulls inward towards the trunk (hand-to-chest shrinks from 683 mm at 1751 to 580 mm at 1758) while staying at shoulder height (y 1.29 to 1.31 m). Seen clearly in `turned 200` and `turned 290` at 1755 and 1758. | Remains straight overhead (elbow 176 to 178 deg, hand y rising slightly to 1.76 m) and begins moving with the shoulder turn. | Right (back) knee straightens (147 -> 161 deg); pelvis starts lifting (0.744 -> 0.752 m); upper body starts rotating (heading turns ~15 deg). |
| **1759 to 1769** | **Full draw-back into her chest:** the right elbow folds sharply from 130 deg (1759) -> 113 deg (1761) -> 82 deg (1764) -> 65 deg (1767) -> 63 deg (1769). The right hand comes right in to her upper chest/sternum (hand-to-chest drops to 367 mm at 1768 to 1769; hand y dips gently to 1.11 m at 1767, never dropping limp to her hip). Unmistakable in `turned 290` and `turned 340` at 1761, 1764, and 1767. | Stays straight (elbow 167 to 176 deg; hand-to-chest 655 to 680 mm), peaking at y 1.80 m (1762) and then sweeping cleanly down in an arc on her left side (y 1.68 m at 1767 -> 1.56 m at 1769) as the torso turns. | Rises onto the straight right leg (knee reaches 176.5 deg by 1764; pelvis rises to 0.802 m by 1769) while rotating her front ~100 deg away from `turned 200` towards `turned 340`. |
| **1770 to 1788** | **Unfolds upward the other way:** from the tight fold at her chest (64 deg at 1770), the bent right elbow lifts up over her brow/head (frames 1773 to 1779, seen in `turned 90` and `turned 340`), then opens outward and high (elbow 74 deg at 1776 -> 99 deg at 1782 -> 120 deg at 1785 -> 135 deg at 1788; hand-to-chest opens back from 371 to 683 mm; hand y rises from 1.14 to 1.59 m). | Remains straight (elbow 173 to 176 deg) and continues its downward sweep out to her left/low side (hand y 1.49 m at 1770 -> 1.15 m at 1776 -> 0.89 m at 1782 -> 0.71 m at 1788). | Completes the ~180 deg turn (now facing `turned 340` by 1776 to 1779), peaks at pelvis y 0.815 m (1774), then pitches forward over a bending left knee (142 -> 122 deg; pelvis back down to 0.755 m at 1788). |

## Check against the Mac chat's reading and `plan.md`

- **Mac chat's reading:** Confirmed in substance, with two small refinements: (1) the elbow fold actually starts around frames **1753 to 1755** rather than 1758 (by 1758 the elbow is already at 137 deg), and (2) during 1758 to 1770 she also rotates her upper body nearly 180 degrees as she rises.
- **`plan.md`:** Two small details differ from the numbers in `plan.md` section 1, neither of which weakens the turn:
  1. On count 8 (1763 to 1787), the right hand first folds *inward and slightly down* to chest height (1.11 m at 1767) before rising over her head and up to 1.59 m at 1788, rather than going straight back-and-up at 1763.
  2. Between 1744 and 1757 the right hand moves ~28 cm in z (it is steadiest from 1746 to 1752, within ~10 cm), and the draw-back is already underway by 1756 to 1760 — which fits `mooring-post` releasing the wrist at frame **1760** right as the hand pulls clear of the partner's closed grip before count 8 (1763).
