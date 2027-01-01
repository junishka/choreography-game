# Chapter four's pictures, from the developer's own (design/chapter4/art) into the game (play/art/chapter4). Nothing is redrawn.
#   python3 pictures4.py
# The two places and the five cards are in the game already, as the developer made them, and are not touched here. This makes the small pieces that the game needs out of them:
#   piet-plank         the plank, cut out along its own ink line. The game tips it over its brick (chapter4-sets.js, drawPlank)
#   piet-plank-floor   what is seen where the plank lay, once it is tipped: the same picture's floorboards from just beside it, two boards to the left
#   piet-brick         the brick. Its left end was under the plank and is not in the picture: it is the same dark face carried on for 14 pixels, turned round, and closed with a line of the picture's own ink
#   piet-desk          the desk with the books and the egg cup on it, along its own ink line, without the chair and with nothing between its legs, so that somebody can stand behind it (chapter4-sets.js, drawDesk)
#   late-chalk         the chalk lines of the close picture of the blackboard, without the board. The blackboard on the wall is empty on purpose, and the game lays them on it, small
#   school-street      the street outside, as the developer made it, with the paper round it and the ruled frame cut off. 1868 by 870: its pixel 0, 0 is 66, 65 of the picture as it was made
#   hopscotch-lit      the hopscotch out of the developer's second picture of the street, in which it is alight, with its sparks and what of it is seen in the wet road. The rest of that picture is the first one again. Laid over the first while the thing is offered to be looked at (chapter4-walk.js)
#   window-view        what is seen from the classroom's window, as the developer made it, with the paper round it and the inked frame cut off. 1912 by 770: its pixel 0, 0 is 44, 44 of the picture as it was made (chapter4-window.js)
#   bruno-pattern-a    the page of Bruno's exercise book, close, with both pencils beside it: 804 by 449 of the picture from 752, 440, at 680 by 380. It is empty, and the game draws his pattern on it (chapter4-sets.js)
#   *-line             nothing, 4 by 4: it tells the game that a place is a finished picture (the same as in pictures3.py)
# All places are in pixels of the pictures, 2000 by 1125.
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
IN, OUT = os.path.join(HERE, '../../design/chapter4/art'), os.path.join(HERE, '../art/chapter4')
room = Image.open(os.path.join(OUT, 'piet-classroom.jpg')).convert('RGB')
R = np.asarray(room).astype(float)


def mask(box, polys, blur=.5, big=4):
    m = Image.new('L', ((box[2] - box[0]) * big, (box[3] - box[1]) * big), 0)
    d = ImageDraw.Draw(m)
    for p in polys:
        d.polygon([((x - box[0]) * big, (y - box[1]) * big) for x, y in p], fill=255)
    return m.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))


def put(im, m, name):
    im.putalpha(m)
    im.save(os.path.join(OUT, name + '.webp'), quality=94, method=6, exact=True)


# ---- the plank ----
BOX = (240, 790, 540, 960)
PLANK = [(259.4, 925.5), (260, 933), (261.3, 938.6), (285, 941), (311, 943.2), (314, 942.4), (345.5, 922.6), (383.3, 899.4), (405.5, 886.4), (440, 864.4), (460, 853), (480, 840.4), (500, 828.4),
         (520, 815.8), (522, 813.6), (522.2, 806), (520.2, 804.4), (500, 803.4), (480, 802.6), (477, 803.4), (460, 812.6), (440, 824.6), (420, 836.6), (398, 849.6), (361, 868), (328, 886.4), (298, 903), (272, 917.6)]
put(room.crop(BOX), mask(BOX, [PLANK]), 'piet-plank')

# ---- the floor under it ----
# The boards run to one point, 985, 582. So a board is moved on to another by turning about that point: along a row, by so many pixels as the row is under 582. Two boards are .37 of that.
# Above row 836 the feet of the tables stand to the left, and the boards come from two to the right instead; beside the near table's foot, from three to the right.
x, y = np.meshgrid(np.arange(BOX[0], BOX[2]), np.arange(BOX[1], BOX[3]))


def beside(turn):
    q = np.clip(x + turn * (y - 582), 116, 1880)
    a = np.floor(q).astype(int)
    t = (q - a)[..., None]
    return R[y, a] * (1 - t) + R[y, a + 1] * t


soft = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)[..., None]
t = soft(y, 832, 840)
floor = beside(.37) * (1 - t) + beside(-.37) * t
foot = (1 - soft(x - .37 * (y - 582), 279, 283)) * (1 - soft(y, 866, 870)) * t
floor = floor * (1 - foot) + beside(.55) * foot
# The near half lay on the floor or close over it, and is now in the plank's shadow: as deep as the shadow painted along its right side, and less at the near end, which goes up. The far half was in the air, and the floor behind it is in the light
lit, dark = R[930:940, 352:372].mean((0, 1)), R[893:901, 384:396].mean((0, 1))
inside = np.asarray(mask(BOX, [PLANK] + [[(a + n, b + n) for a, b in PLANK] for n in (2, 4)], 1.6)).astype(float)[..., None] / 255
deep = (.45 + .55 * soft(x, 262, 340)) * (1 - soft(x, 398, 446)) * np.clip(inside * 2 - 1, 0, 1)
floor = floor * (1 - (1 - dark / lit) * deep)
wide = Image.fromarray(np.uint8(np.asarray(mask(BOX, [PLANK], 0))))
put(Image.fromarray(np.uint8(np.clip(floor, 0, 255))), wide.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.1)), 'piet-plank-floor')

# ---- the brick ----
BRICK = (380, 840, 490, 900)
im = room.crop(BRICK)
P = np.asarray(im).astype(float).copy()
FACE = [(391, 861.6), (449, 868), (449, 892.4), (391, 886.2)]
yy, xx = np.mgrid[BRICK[1]:BRICK[3], BRICK[0]:BRICK[2]]
for j in range(P.shape[0]):
    for i in range(P.shape[1]):
        X, Y = i + BRICK[0], j + BRICK[1]
        edge = 886.2 + (X - 391) * .107 # the front foot of it
        under = 942.4 + (X - 314) * -.615 # the plank's lower line: above that it is the plank
        if 390 <= X <= 449 and Y < edge - 1.6 and Y > 858 and (Y < under + 2.5 or X < 407):
            sx = 446 - (X - 391) * .37 # the dark face where it is seen, turned round
            sy = min(max(Y + .107 * (sx - X), 942.4 + (sx - 314) * -.615 + 3), 888)
            n, v = int(sx), sx - int(sx)
            P[j, i] = R[int(round(sy)), n] * (1 - v) + R[int(round(sy)), n + 1] * v
im = Image.fromarray(np.uint8(P))
big = im.resize((im.width * 4, im.height * 4), Image.LANCZOS)
d = ImageDraw.Draw(big)
ink = tuple(int(v) for v in R[889:894, 448:452].reshape(-1, 3).min(0) + 12)
q = lambda a, b: ((a - BRICK[0]) * 4, (b - BRICK[1]) * 4)
d.line([q(408, 888), q(391.6, 886.2), q(391.6, 861.6), q(449, 868)], fill=ink, width=7, joint='curve')
im = big.resize(im.size, Image.LANCZOS)
WHOLE = [(390.6, 860.6), (416, 847), (473, 854.4), (476, 858), (476.6, 877), (474.6, 879), (451, 893.4), (448.4, 893.4), (390.6, 887.2)]
put(im, mask(BRICK, [WHOLE]), 'piet-brick')

# ---- the desk ----
# read off the picture: the outer line of it all, the books, the cup, and then what is open under it
DESK = (1180, 620, 1600, 900)
D = lambda *p: [(1100 + x / 2.5, 600 + y / 2.5) for x, y in p] # read from an enlargement of 1100, 600, two and a half times
TOP = D((225, 191), (300, 187), (299, 164), (305, 139), (417, 137), (495, 164), (496, 189), (524, 188), (520, 186), (517, 157), (550, 149), (583, 156), (581, 186), (568, 188), (990, 187), (1192, 246), (1190, 274), (1167, 277), (1167, 702), (1117, 702), (1112, 350), (1003, 349), (1001, 600), (960, 600), (959, 350), (595, 350), (597, 708), (556, 711), (554, 655), (358, 655), (358, 710), (314, 711), (311, 668), (280, 607), (246, 610), (239, 239), (226, 216))
put(room.crop(DESK), mask(DESK, [TOP]), 'piet-desk')

# ---- the chalk ----
CHALK = (290, 205, 1712, 930) # both pairs, the arrow and the two circles, whose middles are at 538, 873 and 1463, 873
c = Image.open(os.path.join(IN, 'late-drawing-1.jpg')).convert('L')
a = np.asarray(c).astype(float) - np.asarray(c.filter(ImageFilter.GaussianBlur(34))).astype(float) # how much lighter than the board round it
im = Image.new('RGB', c.size, (233, 230, 217)).crop(CHALK).resize((948, 483))
put(im, Image.fromarray(np.uint8(np.clip((a - 26) / 74, 0, 1) * 255)).crop(CHALK).resize(im.size, Image.LANCZOS), 'late-chalk')

# ---- the street ----
Image.open(os.path.join(IN, 'school-street-source.jpg')).convert('RGB').crop((66, 65, 1934, 935)).save(os.path.join(OUT, 'school-street.jpg'), quality=93)
LIT = (456, 774, 818, 918) # what is different in the second is from 470, 781 to 800, 906; with soft edges round that
lit = Image.open(os.path.join(IN, 'school-street-source-2.jpg')).convert('RGB').crop(LIT)
soft_edge = Image.new('L', lit.size, 0)
ImageDraw.Draw(soft_edge).rectangle((6, 5, lit.width - 7, lit.height - 6), fill=255)
put(lit, soft_edge.filter(ImageFilter.GaussianBlur(2)), 'hopscotch-lit')

# ---- out of the window ----
Image.open(os.path.join(IN, 'window-view.jpg')).convert('RGB').crop((44, 44, 1956, 814)).save(os.path.join(OUT, 'window-view.jpg'), quality=95)

# ---- Bruno's page ----
Image.open(os.path.join(IN, 'bruno-page-source.jpg')).convert('RGB').resize((680, 380), Image.LANCZOS, box=(752, 440, 1556, 440 + 804 * 380 / 680)).save(os.path.join(OUT, 'bruno-pattern-a.jpg'), quality=93)

for name in ('piet-classroom-line', 'school-hall-line'):
    Image.new('RGBA', (4, 4), (0, 0, 0, 0)).save(os.path.join(OUT, name + '.webp'), lossless=True, exact=True)
print(sorted(os.listdir(OUT)))
