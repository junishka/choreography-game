# Chapter two's things looked at closely, from the developer's own pictures (design/chapter2/art) into the game (play/art/chapter2). Nothing is redrawn.
#   python3 pictures2.py
# Each is cut and made smaller, no more. They are kept at four times the units of a card (340 across), so that they stay sharp on a fine screen. Where the game letters them is in CARDS2 in play/src/chapter2-sets.js.
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
IN, OUT = os.path.join(HERE, '../../design/chapter2/art'), os.path.join(HERE, '../art/chapter2')

# left edge, top edge, right edge, bottom edge in the picture's pixels, and the size it goes in at
CARDS = {
    'thirteen-shirts-a': ('thirteen-shirts-front', (0, 3, 2000, 1121), (1360, 760)),  # the whole picture: the box already runs off it above and below
    'thirteen-shirts-b': ('thirteen-shirts-back', (0, 3, 2000, 1121), (1360, 760)),   # the same shirt at the same size
    'letter-a': ('letter-front', (100, 68, 1900, 1074), (1360, 760)),                 # these three in register, and the sheet of the open one whole
    'letter-b': ('letter-back', (100, 68, 1900, 1074), (1360, 760)),
    'letter-open': ('letter-open', (100, 68, 1900, 1074), (1360, 760)),
    'shoal-poster': ('shoal-poster', (66, 100, 1266, 1898), (880, 1320)),             # to the outside of its black frame, without the wall
}
for name, (src, box, size) in CARDS.items():
    Image.open(os.path.join(IN, src + '.jpg')).convert('RGB').crop(box).resize(size, Image.LANCZOS).save(os.path.join(OUT, name + '.jpg'), quality=92)
    if os.path.exists(old := os.path.join(OUT, name + '.webp')):
        os.remove(old)  # the stand-in
print(sorted(os.listdir(OUT)))
