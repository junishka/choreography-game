# Chapter 5: Aim on Line 607 and Line 608 (`ebb-remade`)

## Aim on line 607: "Watch Ebb, one breath behind Sunniva." — FAULT
- Does it follow? Partly. Lines 579 and 582 say Sunniva breathes first and Berit goes when she goes, not that Berit lags a whole breath behind her.
- Anything not yet heard of? No new story fact, but "one breath behind" promises a full-breath lag (9 pulses, 3.6 s) that jars slightly with line 608 ("a moment later") and Odile on line 609 ("one's late").
- Does it tell the player rightly what to watch? No. In `ebb-remade`, Berit dances alone after one shared breath (`LATE = 0.35 s`, `chapter5-watched.js:15`). During `frame()` (`lines 47–49`), Sunniva stands off to the side breathing only `0.6–0.9` pulses (`0.24–0.36 s`) ahead of Berit with a small chest lift (`air5`), barely visible in the wide hall shot (`round5`). Nothing seen reads as "one breath behind Sunniva".
- Code-only fix (no ink change):
  1. Treat Sunniva's lead breath in `before()` (`lines 40–42`) as her first of five, give her standing breath in `frame()` (`lines 47–49`) clear whole-body motion (`want.drop` and shoulder rise, not just `air5`) and a wider lead (`~1.2` pulses, `~0.5 s`), and have her finish breathing at `S.p >= 37` (one full 9-pulse breath before Berit ends) so Berit literally finishes one breath behind her.
  2. Keep Sunniva's breath audio distinct and clearly leading Berit's until `S.p >= 37`, then let Berit finish the fifth breath alone.

## Line 608: "She breathes, and a moment later so do you. Then you go, and she doesn't come with you. Her hands stay up where your back was." — YES (as words)
- Does it follow? Yes. Lines 579, 582, and 607 set up hands on back, Sunniva breathing first, Sunniva staying put, and Berit going; "a moment later" fits `LATE = 0.35 s` and Odile's "one's late" (line 609).
- Anything not yet heard of? No. Her hands staying up was not promised in 579–587, but it follows directly from Berit stepping away from line 607's hands rather than introducing an unexplained premise.
- Staging gap against the words (apart from 608 arriving 19.8 s late): in `before()`, a `0.35 s` chest lift between two overlapping figures is hard to see in the wide `round5` shot; and in `falls()` (`line 24`), Sunniva's hands hold up only `0.8 s` of `S.t` and drop by `3.3 s`, so they do not visually "stay up".
- Code-only fix (no ink change):
  1. In `watch5View()` (`line 83`), frame Sunniva and Berit closer during `before()` before widening to `round5` as Berit leaves, and bump `LATE` slightly (`~0.5 s`) so the second breath is clearly seen.
  2. In `falls()` (`line 24`), keep Sunniva's hands held up much longer (hovering where Berit's back was until near the end of the dance, lowering only in the last breath or on `endWatch5`) so the picture matches "stay up".
