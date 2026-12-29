# The stand-ins for chapter two's pictures: the things looked at closely. Flat washes with the thing's name lettered on them, in the size and the layers pictures.md asks for. The three places and the trams (trams.py) are the developer's own pictures.
#   python3 standins2.py          writes play/art/chapter2/*.webp. It leaves alone any name for which there is a .png or .jpg
import os
from PIL import Image, ImageDraw, ImageFont
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../art/chapter2')
def font(s): return ImageFont.load_default(size=s)
def save(im, name):
    if any(os.path.exists(os.path.join(OUT, name + e)) for e in ('.png', '.jpg', '.jpeg')): return print('kept', name)
    im.save(os.path.join(OUT, name + '.webp'), quality=88, method=6, exact=True)
def words(d, xy, t, s, c): d.text(xy, t, font=font(s), fill=c, anchor='mm')
def thing(d, box, c, label=None, ink='#4a4038'):
    d.rectangle(box, fill=c, outline=ink, width=3)
    if label: words(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), label, 20, ink)

def card(name, label, draw, w=680, h=380, bg='#e2d6b6'):
    im = Image.new('RGB', (w, h), bg); d = ImageDraw.Draw(im); draw(d); words(d, (w / 2, h - 16), label + ', stand-in', 18, '#8d7a5c'); save(im, name)
card('thirteen-shirts-a', 'the box of shirts', lambda d: [thing(d, (150, 60, 530, 340), '#a98d63')] + [thing(d, (180, 90 + i * 17, 500, 107 + i * 17), '#a9a8a2' if i else '#6b6c6c') for i in range(13)])
card('thirteen-shirts-b', 'the new shirt, turned over', lambda d: [thing(d, (200, 50, 480, 340), '#6b6c6c')] + [thing(d, (230 + i * 70, 90, 236 + i * 70, 120), '#e8e2d2') for i in range(4)])
env = lambda d: thing(d, (110, 80, 570, 300), '#e6d7a2')
card('letter-a', 'the envelope', env)
card('letter-b', 'the envelope, its back', lambda d: [env(d), d.line((110, 80, 340, 200, 570, 80), fill='#4a4038', width=3)])
card('letter-open', 'the letter', lambda d: [env(d), thing(d, (120, 40, 560, 330), '#f1ead3')])
im = Image.new('RGB', (760, 1140), '#1d1a18'); d = ImageDraw.Draw(im); d.rectangle((24, 24, 736, 1116), fill='#2f4c52'); d.rectangle((24, 850, 736, 1116), fill='#26383c')
for i in range(12): x, y = 120 + (i % 4) * 170, 200 + (i // 4) * 210; d.line((x - 55, y, x + 55, y), fill='#a9a8a2', width=12); d.line((x, y, x, y + 60), fill='#a9a8a2', width=16)
words(d, (380, 70), 'poster, stand-in', 30, '#7f9599'); save(im, 'shoal-poster')
print(sorted(os.listdir(OUT)))
