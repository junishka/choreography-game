# Chapter three's words, mended along Gemini's reading. Each change is the exact text as it was and the text in its place.
# Run: python3 words-mends.py story/chapter3.ink [--list out.md]. Text that is no longer in the file as it was is reported and left alone. It can be run twice.
import sys
E = [
 ("floor", "the turn of the chapter: after the round, her hand is said to be still shut, whichever answer she gives",
  "- Noor stops there, on one leg, and puts her foot down.\n",
  "- Noor stops there, on one leg, and puts her foot down. Your hand is still shut.\n"),
 ("floor", "the first answer had only her word for it; now it has her hand",
  "    Berit: I was going to. There wasn't anything in my hand.",
  "    Berit: I was going to. My hand's still shut, and there's nothing in it."),
 ("floor", "so that the second answer does not say \"still shut\" again",
  "    On eight her hand comes out of yours. Yours is still shut.",
  "    On eight her hand comes out of yours again. You never opened yours."),
 ("floor", "the letter was behind the lamp in the cab, forty metres up, and she hands it over on the quay",
  "    Noor: But it's wrong.\n    Berit: Then he can correct it.",
  "    Noor: It's in my jacket. I brought it down tonight. But it's wrong.\n    Berit: Then he can correct it."),
 ("cab", "an hour and thirty-nine boxes went by between two lines",
  "Noor: Show me on the ground.",
  "Noor: Show me on the ground, when the ship's empty."),
 ("quay", "fourteen came from nowhere: nothing had said her half is twenty-four counts",
  "Berit: For fourteen counts?",
  "Berit: Your half is twenty-four counts. You wait for fourteen?"),
 ("lights out", "the window was only ever shown through the binoculars, which she may not have looked through",
  "Across the river the lit window goes off too.",
  "Across the river one lit window goes off too."),
 ("quay", "what belt, and why her hands come up black later",
  "Noor: I'm very patient. Get on the belt. It's dry there, and it's softer than it looks.",
  "Noor: I'm very patient. Get on the old coal belt. It's dry there, and it's softer than it looks."),
 ("floor", "why a rope, for a fall that has no rope in it",
  "Noor: Boots off, then. Wind yourself up in the rope, and I'll pull.",
  "Noor: Boots off, then. If it's a spin, wind yourself up in the rope, and I'll pull."),
 ("cab", "\"what happened\" had lost its night",
  "Berit: On Sunday I lost the count in the middle of Herring. I thought that must be what happened.",
  "Berit: On Sunday I lost the count in the middle of Herring. I thought that was what happened, that night."),
 ("lights out", "the question came from a line of Noor's two hundred lines back",
  "* [Who was looking my way, that night? # say]",
  "* [You had your back to me, that night. Who was looking my way? # say]"),
 ("floor", "\"one of those\" had no noun in the exchange",
  "    Berit: Casimir's got one of those. It's to me.\n- else:\n    Berit: I've just been given one of those. It was twenty years late.",
  "    Berit: Casimir has a letter he never passed on. It's to me.\n- else:\n    Berit: I was given a letter last week. It was twenty years late."),
 ("quay", "\"his arm\" before any man is named, and Noor is the post herself in the other half",
  "One of us stands still, and the other one goes out on the end of his arm.",
  "One of us stands still with an arm out, and the other one goes out on the end of it."),
 ("quay", "Berit's only exclamation mark in three chapters",
  "- Berit: You dropped me!",
  "- Berit: You dropped me."),
 ("quay, the caption", "chapter two also begins \"Tuesday evening\", a week before",
  "# way: Tuesday evening, to the end of the east quay.",
  "# way: The Tuesday after, to the end of the east quay."),
 ("floor, said in passing", "her gloves are off by then",
  "    Noor bangs the belt with her glove, where your hands should go.",
  "    Noor bangs the belt with her hand, where your hands should go."),
]
p = sys.argv[1]; s = open(p).read(); done = []; missed = []
for where, why, a, b in E:
    if s.count(b) == 1: done.append((where, why, a, b))
    elif s.count(a) == 1: s = s.replace(a, b); done.append((where, why, a, b))
    else: missed.append((where, a))
open(p, 'w').write(s)
print('changed', len(done), 'of', len(E)); [print('  NOT FOUND:', w, '|', a[:70]) for w, a in missed]
if '--list' in sys.argv:
    q = lambda t: '\n'.join('> ' + l.strip() for l in t.strip().split('\n') if l.strip() and not l.strip().startswith(('{', '}', '- else')))
    open(sys.argv[sys.argv.index('--list') + 1], 'w').write('\n\n'.join(f"**{i + 1}. {w.capitalize()}: {y}.**\n\nWas:\n\n{q(a)}\n\nNow:\n\n{q(b)}" for i, (w, y, a, b) in enumerate(done)) + '\n')
