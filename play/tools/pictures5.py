# Chapter five's pictures, from the developer's own (design/chapter5/art) into the game (play/art/chapter5). Nothing of them is redrawn, and the originals are not touched.
#   python3 pictures5.py
# The three places go in as they are, 2000 by 1125. What stands in front of somebody is cut out along its own ink line, in the pixels of the picture, and lies exactly over itself, as in pictures3.py. The boxes are repeated in
# play/src/chapter5-sets.js, which says how far forward each one stands. Doors and lifts that open are taken from the picture itself by the game, while it runs: what is made here for them is only what is seen behind them.
#   lift-car     the inside of a lift: the painted lift's own steel, the hall's own rail and floor, in a warm light
#   ward-dark    the room that the bed comes out of; ward-lit, the last door along: the corridor's own plain wall and floor, farther off and in another light
#   hospital-street   the street outside, with the paper round it and the ruled frame cut off. 1868 by 804: its pixel 0, 0 is 66, 66 of the picture as it was made (chapter5-walk.js)
# Nobody can get behind the wheelchairs, the desk or the drinks machine (the floor that is walked on begins in front of them), so they are not cut out.
import os
import shutil
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
IN, OUT = os.path.join(HERE, '../../design/chapter5/art'), os.path.join(HERE, '../art/chapter5')
at = lambda n: os.path.join(IN, n + '-1.jpg')
PLACES = ('lift-hall', 'maternity-corridor', 'midwives-room')
for name in PLACES:
    shutil.copyfile(at(name), os.path.join(OUT, name + '.jpg'))

CHAIR_FOOT = [(538, 893), (533.5, 894.5), (531.6, 907), (528, 908.7), (516, 908.3), (512.5, 894.5)]
CHAIR_SIDE = [(468, 880.5), (466, 887), (452, 888), (449, 874), (443, 870.5), (441.6, 850), (439.6, 820), (438.2, 802), (433, 794.5), (431.2, 786), (433, 780)]
PIECES = {
    'room-chair': ('midwives-room', (415, 665, 672, 914), [
        [(421, 698), (424.5, 693), (439, 684), (460, 679), (486, 673.6), (504, 672.6), (522, 673.4), (538, 676.4), (550, 676), (561, 680.4), (568.6, 689), (574.6, 702), (579.8, 722), (582.2, 744), (583, 759), (610, 760.4), (646, 763), (658, 767.4),
         (664.8, 778), (664, 790), (659.4, 799), (655.4, 803), (654.8, 820), (654, 850), (653, 872.4), (648, 874.6), (647, 884), (645, 887), (631, 887), (628.6, 875.4), *CHAIR_FOOT, *CHAIR_SIDE, (434.6, 776), (429.4, 754), (424.4, 726), (420.6, 708)]], []),
    # what of the chair is between us and whoever sits in it: the near arm, with its front and its side
    'room-chair-arm': ('midwives-room', (415, 760, 560, 914), [
        [(433, 779), (439, 773), (450, 770.4), (462.5, 769), (490, 772), (522, 777.4), (530, 781), (535.8, 788.6), (538.6, 800), (539.4, 826), (539.8, 893), *CHAIR_FOOT[1:], *CHAIR_SIDE]], []),
    'room-lamp': ('midwives-room', (630, 558, 736, 880), [
        [(657.5, 567.8), (665, 565.8), (685, 564.8), (705, 566.2), (711.5, 568.4), (730.6, 634), (728.5, 637.4), (708, 640.6), (687.4, 641.4), (687.6, 655.6), (690.4, 655.6), (690, 662), (688.4, 665), (688.4, 672), (688, 848), (690, 849), (690.4, 856.6), (705, 857),
         (713.4, 860.6), (716.4, 866), (715.4, 871), (700, 875), (685, 876), (668, 875), (655.6, 871.4), (653.6, 866), (656.6, 860.6), (668, 856.6), (677, 855.6), (678, 849), (680, 848), (679.6, 672), (679.2, 665), (677, 661), (677, 655.6), (679, 655), (679, 640.6), (660, 639.6), (640, 637.6), (636, 634)],
        [(700.2, 640), (701.8, 640), (702, 664), (703.6, 669), (702, 672), (699, 672), (697.6, 669), (699.8, 664)]], []),
    'room-cupboard': ('midwives-room', (1246, 672, 1430, 880), [
        [(1252, 737.4), (1344, 736.6), (1390, 734), (1396, 735), (1424, 744.6), (1424, 754.4), (1420.4, 755.4), (1420.4, 873.6), (1410.6, 873.6), (1408, 863), (1281.6, 863), (1281.6, 874), (1271.6, 874), (1254.4, 855.6), (1254, 747), (1252, 745)],
        [(1341, 686), (1350, 684.6), (1354, 680), (1366.6, 677), (1379, 680), (1382, 682.6), (1392, 684.4), (1399, 695), (1400, 708), (1393, 725), (1388.6, 729), (1389, 740.6), (1380, 743.4), (1350, 743.4), (1343.6, 740), (1346, 703)]],
        [[(1385, 693), (1389, 694), (1391.6, 700), (1391.6, 708), (1388, 718), (1386.6, 717)]]),
    'room-bed': ('midwives-room', (1456, 726, 1884, 896), [
        [(1463.4, 766.6), (1469.6, 759.6), (1489, 758), (1488.6, 752.6), (1495, 748.4), (1555, 746), (1562, 749.4), (1593, 756.4), (1733, 756.4), (1735, 751.6), (1760, 737.4), (1788, 731.4), (1803, 736), (1840, 741), (1865.6, 755), (1852.4, 768), (1870.6, 774.6),
         (1876.4, 786.7), (1871.6, 798), (1870.6, 809.4), (1620, 810), (1619.6, 826.4), (1593, 825.8), (1543, 830.2), (1537, 825.6), (1536, 810.6), (1510, 810.6), (1466, 791), (1466, 782.7), (1462.4, 773)],
        [(1516.4, 806), (1529.6, 806), (1529.4, 887), (1523, 890.6), (1516, 887.4)], [(1472, 790), (1484.8, 797), (1485, 862), (1473, 862.4)], [(1847.6, 806), (1862.6, 806), (1862.6, 886.6), (1848, 887)], [(1780, 806), (1793.6, 806), (1794, 861), (1780.4, 861.4)]], []),
    # the folded blanket, over the feet of whoever lies there
    'room-blanket': ('midwives-room', (1484, 740, 1626, 834), [
        [(1488.6, 752.6), (1495, 748.4), (1555, 746), (1562, 749.4), (1593, 756.4), (1602, 762), (1602.6, 768), (1615, 773.6), (1620.4, 786), (1619.6, 826.4), (1593, 825.8), (1543, 830.2), (1537, 825.6), (1536, 790), (1532, 778), (1524, 771.4), (1492, 760)]], []),
    'room-door': ('midwives-room', (198, 532, 296, 860), [[(204, 537.4), (217.5, 537.4), (290, 552.6), (290.4, 827.6), (216, 853.2), (204, 853.2)]], []),
    'hall-door': ('lift-hall', (1726, 532, 1832, 860), [[(1732.4, 549.6), (1810, 536.6), (1824.4, 536.6), (1824.4, 852.8), (1814.4, 853.6), (1732.4, 833)]], []),
    'ward-slippers-left': ('maternity-corridor', (514, 840, 590, 880), [[(519, 871), (519.6, 865), (528.6, 857), (530.6, 849.6), (542.5, 844.4), (556, 848.4), (558, 850.4), (567.5, 847), (580.4, 849), (584.8, 856), (583.6, 863), (570, 870.6), (557.5, 874.6), (546, 875.6), (542.6, 873.6), (532.5, 873), (524, 874)]], []),
    'ward-slippers-right': ('maternity-corridor', (758, 840, 828, 880), [[(762.6, 872), (764.6, 865), (770.6, 858.6), (773.6, 850.4), (782.5, 846.4), (797.5, 849.4), (801, 850.4), (807.5, 847.4), (819.4, 850.4), (823.8, 859), (821.6, 864.6), (805, 873), (792.5, 876.6), (786, 875.6), (783.6, 873.6), (775, 874.6), (766, 875.6)]], []),
}
for name, (src, box, polys, holes) in PIECES.items():
    im, big = Image.open(at(src)).convert('RGB').crop(box), 8
    def mask(ps):
        m = Image.new('L', (im.width * big, im.height * big), 0)
        for p in ps:
            ImageDraw.Draw(m).polygon([((x - box[0]) * big, (y - box[1]) * big) for x, y in p], fill=255)
        return m
    # cut .8 of a pixel inside the drawn edge, on the ink and not on the light wall beside it: whoever stands behind has no pale rim round them. A cord as thin as the lamp's is cut as it is
    thin = [p for p in polys if max(x for x, _ in p) - min(x for x, _ in p) < 5]
    m = ImageChops.subtract(mask([p for p in polys if p not in thin]), mask(holes)).filter(ImageFilter.MinFilter(13))
    m = ImageChops.lighter(m, mask(thin))
    m = m.resize(im.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.4))
    im.putalpha(m)
    im.save(os.path.join(OUT, name + '.webp'), quality=95, method=6, exact=True)

# ---- what is behind the doors that open. S: pixels here to one of the picture's, so that the ink stays sharp when the view is near ----
S = 3
def lay(to, src, quad):  # a piece of a picture put on to four corners (left top, right top, right bottom, left bottom)
    w, h, A, B = src.width, src.height, [], []
    for (x, y), (u, v) in zip([(a * S, b * S) for a, b in quad], [(0, 0), (w, 0), (w, h), (0, h)]):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        B += [u, v]
    c = np.linalg.solve(np.array(A, float), np.array(B, float))
    m = Image.new('L', to.size, 0)
    ImageDraw.Draw(m).polygon([(a * S, b * S) for a, b in quad], fill=255)
    to.paste(src.transform(to.size, Image.PERSPECTIVE, c, Image.BICUBIC), (0, 0), m)
def tint(im, rgb, lift=0):
    return Image.fromarray(np.clip(np.asarray(im, float) * np.array(rgb) + lift, 0, 255).astype('uint8'))
def light(im, x, y, r, rgb, floor):  # a lamp at x, y: full there, `floor` of it far away
    h, w = im.height, im.width
    Y, X = np.mgrid[0:h, 0:w] / S
    k = np.exp(-((X - x) ** 2 + (Y - y) ** 2) / (2 * r * r))[..., None]
    return Image.fromarray(np.clip(np.asarray(im, float) * (floor + (1 - floor) * k) * np.array(rgb), 0, 255).astype('uint8'))
def ink(im, lines, w=1.7, seed=5):  # a pen's line: never quite straight and never quite as thick
    d, R = ImageDraw.Draw(im), np.random.RandomState(seed)
    for (x0, y0), (x1, y1) in lines:
        n = max(2, int(np.hypot(x1 - x0, y1 - y0) / 6))
        wob = np.convolve(R.randn(n + 5), np.ones(5) / 5, 'valid')[:n + 1] * .35
        for i in range(n * 8):
            t = i / (n * 8); k = np.interp(t * n, range(n + 1), wob); x, y = x0 + (x1 - x0) * t + k, y0 + (y1 - y0) * t + k * .4; r = (w + k * .7) / 2
            d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=(24, 20, 17))
hall, ward = (Image.open(at(n)).convert('RGB') for n in ('lift-hall', 'maternity-corridor'))

# the lift. Both lifts stand to the right of the middle of the picture, so more of their right wall is seen than of their left one
W, H = 116, 311
car = Image.new('RGB', (W * S, H * S))
steel, side, wood, lino = hall.crop((1237, 548, 1288, 846)), hall.crop((1296, 548, 1338, 846)), hall.crop((1072, 703, 1200, 725)), hall.crop((1100, 885, 1300, 1000))
bl, br, bt, bb = 7, 82, 13, 264
lay(car, tint(side, (1.0, .96, .86)), [(0, 0), (bl, bt), (bl, bb), (0, H)])
lay(car, tint(steel, (1.22, 1.14, .96), 14), [(bl, bt), (br, bt), (br, bb), (bl, bb)])
lay(car, tint(side.transpose(Image.FLIP_LEFT_RIGHT), (1.0, .94, .8)), [(br, bt), (W, 0), (W, H), (br, bb)])
lay(car, tint(lino, (.8, .74, .64)), [(bl, bb), (br, bb), (W, H), (0, H)])
lay(car, tint(hall.crop((400, 300, 600, 360)), (1.15, 1.1, .95), 18), [(0, 0), (W, 0), (br, bt), (bl, bt)])
lay(car, wood, [(bl + 3, 143), (br - 4, 143), (br - 4, 157), (bl + 3, 157)])
lay(car, wood, [(br + 3, 142), (W, 149), (W, 168), (br + 3, 158)])
car = light(car, 44, 30, 150, (1.12, 1.06, .9), .66)
ink(car, [((bl, bt), (br, bt)), ((br, bt), (br, bb)), ((bl, bb), (br, bb)), ((bl, bt), (bl, bb)), ((br, bt), (W, 0)), ((br, bb), (W, H)), ((bl, bb), (0, H)), ((bl + 3, 143), (br - 4, 143)), ((bl + 3, 157), (br - 4, 157)), ((br + 3, 142), (W, 149)), ((br + 3, 158), (W, 168)), ((br - 4, 143), (br - 4, 157)), ((br + 3, 142), (br + 3, 158))], 1.5)
car.save(os.path.join(OUT, 'lift-car.webp'), quality=93, method=6)

# two rooms off the corridor: its own back wall two metres farther off (0.56 of the size, towards row 600, where our eyes are), without the rail
def beyond(wide, rgb, lamp, floor, seed):
    im, h, k, foot = Image.new('RGB', (wide * S, 312 * S)), 312, .56, 743 - 539
    a = ward.crop((1184, 491, 1304, 855)); band = a.crop((0, 254, 120, 278)); a.paste(band, (0, 204)); a.paste(band.transpose(Image.FLIP_LEFT_RIGHT), (0, 228))
    two = Image.new('RGB', (120 * 4, 364)); [two.paste(a if i % 2 else a.transpose(Image.FLIP_LEFT_RIGHT), (120 * i, 0)) for i in range(4)]
    n = int(wide / k); lay(im, two.crop((40, 0, 40 + n, 364)), [(0, 0), (wide, 0), (wide, foot), (0, foot)])
    lay(im, ward.crop((830, 868, 1120, 1000)), [(0, foot), (wide, foot), (wide, h), (0, h)])
    im = light(im, *lamp, rgb, floor); ink(im, [((0, foot), (wide, foot)), ((0, foot - 13), (wide, foot - 13)), ((0, 112), (wide, 112))], 1.2, seed); return im
beyond(121, (.72, .74, .86), (96, 190, 70), .42, 3).save(os.path.join(OUT, 'ward-dark.webp'), quality=93, method=6)
beyond(224, (1.24, 1.1, .8), (112, 70, 190), .8, 4).save(os.path.join(OUT, 'ward-lit.webp'), quality=93, method=6)

# ---- the street ----
Image.open(os.path.join(IN, 'hospital-street-source.jpg')).convert('RGB').crop((66, 66, 1934, 870)).save(os.path.join(OUT, 'hospital-street.jpg'), quality=93)

# nothing, so that the game takes each place for a finished picture and puts no paper grain of its own over it, as chapter one's and chapter three's places have
for name in (*PLACES, 'hospital-street'):
    Image.new('RGBA', (4, 4), (0, 0, 0, 0)).save(os.path.join(OUT, name + '-line.webp'), lossless=True, exact=True)
print(sorted(os.listdir(OUT)))
