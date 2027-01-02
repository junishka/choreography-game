# Chapter six's pictures, from the developer's own (design/chapter6/art) into the game (play/art/chapter6, and the two portraits). Nothing of them is redrawn, and the originals are not touched.
#   python3 pictures6.py
# The places go in as they are, 2000 by 1125. What stands in front of somebody in the kitchen is cut out along its own ink line and lies exactly over itself, as in pictures5.py. The boxes are repeated in play/src/chapter6-sets.js.
#   kitchen-table   the table with its four cups and the keys on it. kitchen-cups: the cups alone, for in front of Ruth's forearms. kitchen-chair: the chair at its left end, and the leg of the table that is seen past it, for whoever goes by behind it
#   mags-drawing, cigarette-case   the two cards, without their paper and their ruled frames
#   portraits/hedda, ruth   for the page. front/hedda   for the first page: its parchment divided out to white, as the others there are, because the page lays it on its own
import os
import shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
IN, ART = os.path.join(HERE, '../../design/chapter6/art'), os.path.join(HERE, '../art')
OUT = os.path.join(ART, 'chapter6')
os.makedirs(OUT, exist_ok=True)
at = lambda n: os.path.join(IN, n + '-1.jpg')
PLACES = ('school-landing', 'life-class', 'life-class-empty', 'brill-hall', 'brill-kitchen')
for name in PLACES:
    shutil.copyfile(at(name), os.path.join(OUT, name + '.jpg'))
    os.chmod(os.path.join(OUT, name + '.jpg'), 0o644)
# nothing, so that the game takes each place for a finished picture and puts no paper grain of its own over it
for name in PLACES:
    if name != 'life-class-empty':
        Image.new('RGBA', (4, 4), (0, 0, 0, 0)).save(os.path.join(OUT, name + '-line.webp'), lossless=True, exact=True)

T = lambda ps: [(1220 + x / 3, 690 + y / 3) for x, y in ps]  # read off an enlargement, three times
C = lambda ps: [(1225 + x / 6, 700 + y / 6) for x, y in ps]  # and six times
CUPS = [
    T([(472, 80), (480, 74), (505, 71), (535, 74), (547, 82), (546, 110), (541, 142), (530, 151), (500, 152), (484, 146), (477, 128), (464, 125), (451, 114), (447, 100), (453, 88), (471, 85)]),
    T([(590, 120), (602, 112), (635, 109), (665, 112), (676, 120), (676, 128), (690, 127), (698, 138), (694, 154), (680, 165), (669, 166), (662, 179), (645, 185), (618, 184), (602, 176), (595, 155)]),
    T([(1019, 78), (1032, 71), (1060, 68), (1088, 71), (1099, 79), (1098, 108), (1092, 133), (1078, 141), (1048, 140), (1034, 133), (1028, 116), (1014, 112), (1004, 99), (1007, 86), (1019, 82)]),
    T([(1136, 99), (1150, 92), (1180, 89), (1208, 92), (1220, 101), (1221, 107), (1236, 108), (1243, 120), (1238, 136), (1224, 147), (1213, 149), (1208, 162), (1192, 169), (1162, 168), (1146, 160), (1140, 138)]),
]
HOLES = [T([(457, 97), (468, 93), (471, 116), (461, 112)]), T([(1012, 92), (1020, 89), (1023, 108), (1014, 105)])]
TABLE = T([(228, 120), (234, 116), (1357, 114), (1648, 197), (1646, 231), (1602, 236), (1594, 770), (1548, 772), (1536, 764), (1516, 302), (1364, 303), (1356, 643), (1318, 646), (1300, 638), (1296, 303), (470, 303), (452, 780), (408, 783), (400, 774), (390, 292), (296, 238), (290, 190), (268, 172), (230, 149)])
CHAIR = [T([(268, 170), (292, 188), (298, 238), (330, 258), (326, 600), (274, 600)]), *[C(p) for p in (
    [(20, 75), (35, 66), (78, 66), (84, 100), (180, 690), (146, 712), (146, 815), (185, 845), (128, 1300), (68, 1304), (62, 1280), (112, 800), (108, 690)],
    [(122, 125), (140, 113), (180, 114), (190, 130), (292, 700), (300, 830), (292, 895), (235, 1415), (225, 1428), (175, 1425), (163, 1405), (215, 880), (212, 700)],
    [(52, 100), (122, 138), (135, 250), (66, 200)], [(95, 405), (115, 402), (168, 465), (182, 540), (112, 500)], [(146, 710), (283, 688), (640, 670), (750, 735), (752, 890), (300, 900), (146, 820)],
    [(150, 1098), (605, 1080), (605, 1130), (150, 1152)], [(255, 1205), (735, 1183), (735, 1240), (255, 1255)], [(602, 890), (660, 890), (660, 1290), (604, 1290)], [(720, 880), (755, 880), (758, 1400), (740, 1408), (722, 1390)])]]
PIECES = {'kitchen-table': ((1290, 708, 1776, 956), [TABLE, *CUPS], HOLES), 'kitchen-cups': ((1290, 708, 1776, 956), CUPS, HOLES), 'kitchen-chair': ((1224, 706, 1356, 942), CHAIR, [])}
for name, (box, polys, holes) in PIECES.items():
    im, big = Image.open(at('brill-kitchen')).convert('RGB').crop(box), 8
    def mask(ps):
        m = Image.new('L', (im.width * big, im.height * big), 0)
        for p in ps:
            ImageDraw.Draw(m).polygon([((x - box[0]) * big, (y - box[1]) * big) for x, y in p], fill=255)
        return m
    m = ImageChops.subtract(mask(polys), mask(holes)).filter(ImageFilter.MinFilter(9)).resize(im.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.4))
    im.putalpha(m)
    im.save(os.path.join(OUT, name + '.webp'), quality=95, method=6, exact=True)

# ---- the two cards: 340 across, and as tall as the picture wants (the drawing's is 340 by 208) ----
Image.open(at('mags-drawing')).convert('RGB').crop((168, 54, 1832, 1072)).resize((1020, 624), Image.LANCZOS).save(os.path.join(OUT, 'mags-drawing.jpg'), quality=93)
Image.open(at('cigarette-case')).convert('RGB').crop((212, 112, 1820, 1010)).resize((680, 380), Image.LANCZOS).save(os.path.join(OUT, 'cigarette-case.jpg'), quality=93)

# ---- the portraits ----
for n in ('hedda', 'ruth'):
    Image.open(at(n + '-portrait')).convert('RGB').resize((800, 800), Image.LANCZOS).save(os.path.join(ART, 'portraits', n + '.webp'), quality=88, method=6)
im = np.asarray(Image.open(at('hedda-portrait')).convert('RGB'), float)
Y, X = np.mgrid[0:2000, 0:2000] / 1000 - 1
rim = np.zeros((2000, 2000), bool); rim[:90] = rim[:, :170] = rim[:, 1790:] = True  # bare parchment: its colour there, fitted over the whole of it
A = np.stack([np.ones_like(X), X, Y, X * X, Y * Y, X * Y], -1)
pick = np.flatnonzero(rim)[::37]
paper = np.stack([A @ np.linalg.lstsq(A.reshape(-1, 6)[pick], im[..., c].ravel()[pick], rcond=None)[0] for c in range(3)], -1)
white = np.clip(im / (paper * .965) * 255, 0, 255).astype('uint8')
Image.fromarray(white).crop((196, 110, 1780, 1961)).resize((1360, 1589), Image.LANCZOS).save(os.path.join(ART, 'front', 'hedda.webp'), quality=90, method=6)
print(sorted(os.listdir(OUT)))
