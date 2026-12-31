# Chapter three's pictures, from the developer's own (design/chapter3/art) into the game (play/art/chapter3). Nothing is redrawn.
#   python3 pictures3.py
# The two places go in as they are, 2000 by 1125. The things looked at closely are cut to 680 by 380, the size of a card. What stands in front of somebody
# is cut out along its own ink line, in the pixels of the picture, and lies exactly over itself (the same thing as fore() in tools/sets/gen.py does for chapter one's bed and drapes).
# The boxes below are repeated in COVERS in play/src/chapter3-sets.js, which says how far forward each one stands.
import os
import shutil
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
IN, OUT = os.path.join(HERE, '../../design/chapter3/art'), os.path.join(HERE, '../art/chapter3')
at = lambda n: os.path.join(IN, n + '.jpg')

for name, src in (('crane-quay', 'crane-quay-2'), ('crane-cab', 'crane-cab-2'), ('far-bank', 'far-bank-2')):  # far-bank: 2000 by 857, what is seen through the binoculars at eleven (its places: src/chapter3-farbank.js)
    shutil.copyfile(at(src), os.path.join(OUT, name + '.jpg'))

# left edge, top edge, width in the picture's pixels; the height follows from 680 by 380
CARDS = {
    'binoculars-a': ('binoculars-2', 100, 66, 1800),              # both circles whole, and black to the edges
    'egg-cup-a': ('egg-cup-2', 150, 128, 1560),                   # cup, pencils and the room beside it on the sill
    'noor-envelope-a': ('noor-envelope-front-2', 105, 64, 1800),  # the stamp, and the empty middle for the name
    'noor-envelope-b': ('noor-envelope-back-2', 105, 64, 1800),   # in register with the front
}
for name, (src, x, y, w) in CARDS.items():
    im = Image.open(at(src)).convert('RGB').crop((x, y, x + w, y + round(w * 380 / 680)))
    im.resize((680, 380), Image.LANCZOS).save(os.path.join(OUT, name + '.jpg'), quality=92)

POLES = [551, 598, 645, 691, 738, 785, 833]  # the rungs of the ladder, for the narrow gap between its left rail and the leg
PIECES = {
    # the left front leg from above anybody's head down, with the ladder on it
    'quay-leg-left': ('crane-quay-2', (225, 500, 450, 920), [
        [(301, 500), (424, 500), (421, 560), (415, 630), (409, 700), (402, 770), (399, 812), (402, 818), (401, 828), (396, 836), (396, 852), (346, 852), (346, 911), (242, 911), (241, 894), (258, 885), (272, 882), (289, 838), (290, 820), (294, 720), (298, 600)],
        [(281, 500), (297, 500), (291, 690), (283, 866), (269, 868), (272, 690)],
        *[[(276, y - 5), (302, y - 5), (302, y + 5), (276, y + 5)] for y in POLES],
    ]),
    'quay-crate': ('crane-quay-2', (335, 750, 515, 965), [
        [(344, 849), (402, 832), (420, 826), (420, 776), (423, 763), (430, 759), (441, 759), (448, 763), (450, 776), (453, 790), (453, 825), (506, 835), (506, 917), (420, 956), (344, 937)],
        [(411, 795), (415, 790), (422, 790), (422, 827), (415, 826), (411, 820)],
    ]),
    'quay-bollard': ('crane-quay-2', (1230, 795, 1585, 1010), [
        [(1446, 823), (1451, 813), (1465, 806), (1492, 802), (1515, 804), (1536, 811), (1547, 821), (1548, 831), (1543, 840), (1532, 846), (1530, 858), (1531, 886), (1542, 896), (1543, 905), (1577, 927), (1577, 945), (1463, 950), (1454, 944), (1423, 903), (1424, 896), (1452, 894), (1454, 887), (1463, 883), (1466, 860), (1462, 845), (1450, 836)],
        [(1318, 910), (1330, 902), (1348, 899), (1370, 900), (1392, 896), (1410, 899), (1425, 904), (1438, 919), (1446, 935), (1454, 948), (1448, 960), (1430, 970), (1402, 977), (1362, 978), (1322, 968), (1303, 957), (1295, 942), (1298, 929)],
        [(1436, 912), (1458, 902), (1462, 910), (1440, 925)],
        [(1300, 934), (1274, 949), (1250, 947), (1238, 953), (1237, 958), (1244, 967), (1258, 962), (1282, 960), (1301, 949)],
        [(1400, 973), (1432, 974), (1470, 977), (1500, 986), (1524, 1004), (1512, 1005), (1488, 993), (1460, 988), (1420, 984)],
    ]),
    'quay-leg-right': ('crane-quay-2', (1560, 500, 1765, 920), [
        [(1578, 500), (1698, 500), (1699, 560), (1702, 640), (1705, 720), (1710, 826), (1715, 829), (1714, 837), (1732, 882), (1743, 883), (1744, 889), (1757, 893), (1756, 909), (1618, 912), (1567, 879), (1567, 868), (1577, 862), (1585, 861), (1604, 834), (1598, 824), (1598, 814), (1602, 812), (1597, 740), (1590, 660), (1583, 560)],
    ]),
    # the driver's seat, for whoever stands behind it
    'cab-seat': ('crane-cab-2', (895, 450, 1250, 900), [
        [(1156, 502), (1160, 477), (1166, 465), (1180, 460), (1215, 461), (1230, 469), (1236, 502), (1236, 527), (1230, 536), (1218, 540), (1231, 546), (1237, 562), (1235, 590), (1226, 640), (1211, 695), (1203, 735), (1197, 750), (1194, 762), (1190, 780), (1180, 805), (1171, 816), (1145, 818), (1144, 826), (1142, 836), (1118, 840), (1140, 841), (1155, 885), (1150, 893), (1002, 893), (996, 887), (996, 852), (1000, 840), (1019, 839), (1010, 834), (1005, 815), (990, 815), (980, 806), (960, 816), (945, 811), (940, 803), (919, 740), (903, 715), (904, 700), (912, 696), (925, 695), (932, 705), (932, 735), (955, 799), (974, 797), (973, 789), (961, 765), (956, 740), (960, 712), (971, 701), (988, 697), (973, 655), (961, 649), (957, 640), (961, 631), (970, 627), (981, 633), (983, 645), (978, 653), (996, 696), (1020, 695), (1065, 706), (1097, 705), (1096, 662), (1104, 630), (1121, 602), (1135, 570), (1146, 540), (1156, 531), (1174, 527), (1160, 520)],
        [(1012, 640), (1017, 631), (1027, 626), (1106, 628), (1106, 662), (1096, 661), (1040, 651), (1022, 648)],
        [(1038, 675), (1041, 668), (1052, 664), (1130, 666), (1160, 671), (1200, 690), (1200, 712), (1150, 709), (1097, 701), (1066, 690), (1046, 689)],
    ]),
    # what of the seat is between us and whoever sits in it: the near arm, the hinge of the back, the near lever
    'cab-seat-arm': ('crane-cab-2', (1010, 655, 1210, 830), [
        [(1038, 675), (1041, 668), (1052, 664), (1130, 666), (1160, 671), (1165, 681), (1190, 682), (1200, 692), (1200, 705), (1188, 715), (1150, 709), (1097, 701), (1066, 690), (1046, 689)],
        [(1095, 813), (1096, 795), (1104, 782), (1138, 777), (1150, 757), (1162, 741), (1180, 739), (1193, 756), (1190, 780), (1176, 808), (1168, 817), (1100, 816)],
        [(1018, 725), (1023, 719), (1034, 716), (1043, 724), (1043, 736), (1037, 742), (1058, 803), (1067, 812), (1065, 821), (1055, 826), (1045, 821), (1042, 810), (1052, 803), (1030, 741), (1022, 738), (1018, 732)],
    ]),
}
for name, (src, box, polys) in PIECES.items():
    im, big = Image.open(at(src)).convert('RGB').crop(box), 4
    m = Image.new('L', (im.width * big, im.height * big), 0)
    d = ImageDraw.Draw(m)
    for p in polys:
        d.polygon([((x - box[0]) * big, (y - box[1]) * big) for x, y in p], fill=255)
    m = m.resize(im.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.5))
    im.putalpha(m)
    im.save(os.path.join(OUT, name + '.webp'), quality=92, method=6, exact=True)
# The binoculars on their hook in the cab, which she takes down. They are painted 35 cm wide there, twice too large (the developer, 31 December), so the picture is always covered at that place, by one of two pieces:
# cab-binoculars-hung, the same pair at its true size, 17 cm, on a strap of half a metre, and cab-binoculars-wall, the bare wall and the empty hook, while she has them. cab-binoculars is the pair by itself, for her hands, at twice the size of the painted one's pixels.
# The two pieces are in the picture's own pixels and lie exactly over it (see binoculars in play/src/chapter3-sets.js and chapter3-binoculars.js).
# At half its size the pair's ink would be half as heavy as the hook's: its outline and the main lines inside it are drawn again over the small one, as heavy as the lines round it, and it is given back the grain that is lost in making it small.
# The wall is the wall right round them: its wash is carried in evenly from the edge of the hole, and its grain is small torn pieces of the bare wall beside, no two from one place.
import numpy as np
BINO = [(370, 1200), (385, 1181), (430, 1174), (480, 1184), (496, 1206), (491, 1265), (482, 1292), (503, 1298), (514, 1284), (535, 1276), (556, 1286), (566, 1298), (580, 1294), (565, 1262), (564, 1220), (580, 1197), (630, 1192), (680, 1203), (692, 1226), (683, 1290), (674, 1306), (735, 1323), (766, 1346), (767, 1560), (757, 1577), (766, 1640), (773, 1700), (766, 1752), (720, 1783), (660, 1786), (600, 1772), (561, 1738), (567, 1690), (583, 1630), (600, 1582), (560, 1550), (532, 1556), (505, 1563), (478, 1556), (468, 1541), (420, 1548), (384, 1562), (389, 1640), (388, 1700), (376, 1746), (330, 1758), (260, 1756), (205, 1737), (178, 1702), (190, 1650), (224, 1532), (220, 1500), (240, 1420), (268, 1310), (300, 1290), (384, 1290), (368, 1262)]
HOLE = [  # it, its strap, and the shadows of both. Measured in a print six times as large, from 1400, 320
    [(160, 1500), (215, 1280), (290, 1270), (290, 1160), (700, 1160), (800, 1240), (850, 1330), (890, 1500), (895, 1830), (860, 1885), (780, 1905), (600, 1850), (540, 1760), (490, 1840), (390, 1878), (290, 1850), (160, 1740)],
    [(445, 425), (470, 425), (560, 440), (545, 520), (500, 720), (478, 860), (468, 1180), (285, 1300), (290, 1200), (330, 960), (362, 830), (385, 690), (425, 500)],
    [(540, 425), (600, 425), (625, 440), (668, 440), (672, 560), (705, 760), (758, 1010), (800, 1240), (660, 1260), (625, 1010), (580, 780), (540, 520)],
]
LINES = [[(275, 1312), (305, 1338), (400, 1358), (468, 1332)], [(222, 1505), (260, 1534), (330, 1554), (390, 1557), (430, 1540)], [(190, 1652), (240, 1680), (310, 1688), (388, 1670)], [(572, 1680), (640, 1714), (720, 1712), (770, 1690)],
         [(592, 1334), (640, 1358), (720, 1362), (765, 1350)], [(562, 1545), (620, 1570), (700, 1580), (757, 1562)], [(370, 1262), (430, 1280), (490, 1266)], [(565, 1268), (620, 1291), (682, 1289)], [(436, 1386), (520, 1400), (608, 1386)], [(422, 1506), (510, 1527), (598, 1510)], [(490, 1400), (490, 1512)], [(556, 1400), (556, 1512)]]
SMALL = 283 * .17 / 99  # of its painted size
def rounded(q, shut=False):  # the corners of a line taken off, twice
    for _ in range(2):
        n = [((a[0] * (3 - 2 * t) + b[0] * (1 + 2 * t)) / 4, (a[1] * (3 - 2 * t) + b[1] * (1 + 2 * t)) / 4) for a, b in zip(q, q[1:] + q[:1] if shut else q[1:]) for t in (0, 1)]; q = n if shut else [q[0]] + n[1:-1] + [q[-1]]
    return q
def strokes(size, k, ox, oy, lines, wide, ink=(27, 22, 15)):  # lines of ink on nothing: a picture of the colour, and how much of it there is
    m = Image.new('L', (size[0] * 8, size[1] * 8), 0); d = ImageDraw.Draw(m)
    for q, w in zip(lines, wide):
        p = [((x - ox) * k * 8, (y - oy) * k * 8) for x, y in q]; d.line(p, fill=255, width=round(w * 8), joint='curve')
        for x, y in (p[0], p[-1]): d.ellipse((x - w * 4, y - w * 4, x + w * 4, y + w * 4), fill=255)
    return np.array(ink, float), np.asarray(m.resize(size, Image.LANCZOS))[..., None] / 255.
def pair(scale):  # the pair by itself. scale: pixels to one of the picture's. Its colour, and where it is
    src = Image.open(at('crane-cab-2')).convert('RGB').crop((1424, 510, 1534, 624)); W, H = round(110 * scale), round(114 * scale); c = np.asarray(src.resize((W, H), Image.LANCZOS)).astype(float)
    m = Image.new('L', (W * 8, H * 8), 0); ImageDraw.Draw(m).polygon([((x / 6 - 24) * scale * 8, (y / 6 - 190) * scale * 8) for x, y in rounded(BINO, True)], fill=255); a = np.asarray(m.resize((W, H), Image.LANCZOS))[..., None] / 255.
    one = scale / SMALL; out = rounded(BINO, True); out += out[:2]
    for q, w in [([out], [1.9 * one])] + [([l], [1.25 * one]) for l in map(rounded, LINES)]:
        ink, k = strokes((W, H), scale / 6, 144, 1140, q, w); c = c * (1 - k) + ink * k; a = np.maximum(a, k) if q[0] is out else a
    return c, a
def wall():
    x0, y0, x1, y1 = box = (1396, 280, 1562, 760)
    im = Image.open(at('crane-cab-2')).convert('RGB').crop(box)
    a = np.asarray(im).astype(float); h, w = a.shape[:2]
    big = 4
    def mask(polys, k, ox, oy):
        m = Image.new('L', (w * big, h * big), 0); d = ImageDraw.Draw(m)
        for p in polys: d.polygon([((x / k + ox - x0) * big, (y / k + oy - y0) * big) for x, y in p], fill=255)
        return m.resize((w, h), Image.LANCZOS)
    cover = np.asarray(mask(HOLE, 6, 1400, 320)) / 255.
    prong = np.asarray(mask([[(345, 1200), (362, 1248), (400, 1296), (450, 1318), (505, 1296), (548, 1236), (584, 1172), (622, 1100), (650, 960), (600, 880), (520, 890), (480, 960), (470, 1090)]], 20, 1465, 330)) / 255.; cover = cover * (1 - prong); hole = cover > .02  # the end of the hook, in front of the strap
    def blur(v, r):
        k = np.exp(-(np.arange(-3 * r, 3 * r + 1) / r) ** 2 / 2); k /= k.sum(); q = np.pad(v, [(3 * r, 3 * r)] * 2 + [(0, 0)] * (v.ndim - 2))
        return np.apply_along_axis(np.convolve, 1, np.apply_along_axis(np.convolve, 0, q, k, 'valid'), k, 'valid')
    # what is wall and nothing else: not the hole, the hook, the envelopes, the edge of the room, or any line of ink
    lum = a.mean(2); other = np.zeros((h, w), bool)
    other[:, 1552 - x0:] = 1; other[:12] = 1; other[332 - y0:396 - y0, 1470 - x0:1514 - x0] = 1; other[430 - y0:530 - y0, :1438 - x0] = 1; other[:415 - y0, :1408 - x0] = 1
    ok = ~hole & ~other; near = blur(np.where(ok, lum, 0), 6) / np.maximum(blur(ok * 1., 6), 1e-3); ink = ok & (lum < near - 17)
    ink = np.asarray(Image.fromarray((ink * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3))) > 0; ok &= ~ink
    k = blur(ok * 1., 5)[..., None]; low = blur(a * ok[..., None], 5) / np.maximum(k, 1e-3)
    # the wash: from the edge inwards, as evenly as it can go
    v = np.where(ok[..., None], low, a[ok].mean(0)); free = ~ok
    for step in (16, 8, 4, 2, 1):
        for _ in range(1500):
            q = np.pad(v, ((step, step), (step, step), (0, 0)), 'edge'); m = (q[2 * step:, step:-step] + q[:-2 * step, step:-step] + q[step:-step, 2 * step:] + q[step:-step, :-2 * step]) / 4; v[free] = m[free]
    # the grain
    fine = a - low; R = np.random.default_rng(3); n = 26; g = np.zeros_like(a); used = []
    t = np.sin((np.arange(n) + .5) / n * np.pi) ; W = (t[:, None] * t[None])[..., None]; tot = np.zeros((h, w, 1))
    fit = [(y, x) for y in range(0, h - n) for x in range(0, w - n) if ok[y:y + n, x:x + n].all()]
    for y in range(-n, h, n // 2):
        for x in range(-n, w, n // 2):
            Y0, X0, Y1, X1 = max(0, y), max(0, x), min(h, y + n), min(w, x + n)
            if Y1 <= Y0 or X1 <= X0 or not hole[Y0:Y1, X0:X1].any(): continue
            best = max((fit[i] for i in R.integers(0, len(fit), 40)), key=lambda c: min([abs(c[0] - u[0]) + abs(c[1] - u[1]) for u in used[-60:]] + [99])); used.append(best)
            p = fine[best[0]:best[0] + n, best[1]:best[1] + n]; p = np.rot90(p, 2) if R.random() < .5 else p; p = p - p.mean((0, 1)); s = (slice(Y0 - y, Y1 - y), slice(X0 - x, X1 - x))
            g[Y0:Y1, X0:X1] += (p * W)[s]; tot[Y0:Y1, X0:X1] += (W ** 2)[s]
    made = v + g / np.sqrt(np.maximum(tot, 1e-3)); cover = np.clip(blur(cover, 1) * 1.6, 0, 1) * (1 - prong); hole = cover > .02; out = a + (made - a) * cover[..., None]
    # the pair at its true size, on the hook
    hung, sh = out.copy(), np.median((a / np.maximum(made, 1))[1786 // 6 + 320 - y0:1840 // 6 + 320 - y0, 310 // 6 + 1400 - x0:430 // 6 + 1400 - x0], (0, 1)); c, k = pair(SMALL); H, W_ = k.shape[:2]; X, Y = 1483 - 55 * SMALL - x0, 479 - 57 * SMALL - y0; ix, iy = round(X), round(Y)
    full = np.zeros((h, w, 1)); full[iy:iy + H, ix:ix + W_] = k; col = np.zeros((h, w, 3)); col[iy:iy + H, ix:ix + W_] = c
    lug = lambda x, y: (ix + x0 + (x + 55) * SMALL, iy + y0 + (y + 57) * SMALL); L, Rr = lug(-25, -30), lug(40, -28)
    strap = [[(1478.7, 390.5), (1477, 404), (1473.6, 432), L], [(1494.4, 390.5), (1496.4, 408), (1499.8, 436), Rr]]  # from where the painted one comes off the hook
    _, s1 = strokes((w, h), 1, x0, y0, strap, [5.8, 5.8]); tone, s2 = strokes((w, h), 1, x0, y0, strap, [2.1, 2.1], (92, 82, 72))
    cast = np.maximum(full, s1); cast = np.roll(cast, (8, 7), (0, 1)); cast = blur(cast, 1); cast[:393 - y0] = 0; hung *= 1 - cast * (1 - sh)  # its shadow falls where the painted one's did, nearer, because it is smaller and hangs closer to the wall
    hatch = [[(1503 + i * 2.6, 486 + i * 2.2), (1499.5 + i * 2.6, 494 + i * 2.2)] for i in range(4)]; ink, few = strokes((w, h), 1, x0, y0, hatch, [.8] * 4); hung = hung * (1 - few * .5) + ink * few * .5
    rough = np.clip(g / np.sqrt(np.maximum(tot, 1e-3)), -25, 25) * .55
    for colour, much in ((np.array([27., 22, 15]), s1), (tone, s2), (col, full)): hung = hung * (1 - much) + (colour + rough * np.clip(np.asarray(colour) / 90, .25, 1)) * much
    # the hook without the strap round it. Measured in a print twenty times as large, from 1465, 330: the iron of the plate from just above, and the plate's lower edge
    plate = np.asarray(mask([[(222, 1215), (232, 1040), (330, 1010), (440, 1010), (490, 1075), (478, 1105), (380, 1205), (366, 1250), (300, 1240)]], 20, 1465, 330)) / 255.; up = np.roll(out, 9, 0); up[:, 1485 - x0:] = up[:, 1480 - x0:1481 - x0]
    out = out * (1 - plate[..., None]) + up * plate[..., None]
    m = Image.new('L', (w * 8, h * 8), 0); d = ImageDraw.Draw(m); P = lambda q: [((x / 20 + 1465 - x0) * 8, (y / 20 + 330 - y0) * 8) for x, y in q]
    for q in ([(213, 1190), (222, 1222), (300, 1243), (362, 1246)], [(428, 990), (438, 1050), (482, 1098)], [(480, 1096), (430, 1160), (376, 1212), (366, 1240), (392, 1282)]): d.line(P(q), fill=235, width=13, joint='curve')
    line = (np.asarray(m.resize((w, h), Image.LANCZOS)) / 255.)[..., None]; out = out * (1 - line) + np.array([28., 23, 16]) * line
    all_ = hole | (plate > .02) | (line[..., 0] > .02); soft = Image.fromarray((all_ * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1))
    res = Image.fromarray(np.clip(out + .5, 0, 255).astype('uint8')); res.putalpha(soft); b = (1420 - x0, 380 - y0, 1556 - x0, 645 - y0); res.crop(b).save(os.path.join(OUT, 'cab-binoculars-wall.webp'), lossless=True, exact=True)
    res = Image.fromarray(np.clip(hung + .5, 0, 255).astype('uint8')); more = hole | ((np.maximum(np.maximum(full, s1), cast))[..., 0] > .02) | (few[..., 0] > .02); res.putalpha(Image.fromarray((more * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1))); res.crop(b).save(os.path.join(OUT, 'cab-binoculars-hung.webp'), lossless=True, exact=True)
    c, k = pair(2); im = Image.fromarray(np.clip(c + .5, 0, 255).astype('uint8')); im.putalpha(Image.fromarray((k[..., 0] * 255).astype('uint8'))); im.save(os.path.join(OUT, 'cab-binoculars.webp'), quality=95, method=6, exact=True)
wall()
# The envelopes in the clip under the lamp, which are painted 30 cm long there (the developer, 31 December: "too big compare to binocular"). The letter Noor hands over is 17.2 cm (LETTER in play/src/modelled/shape.js), and so is the one on top here.
# cab-envelopes is the same bundle at that size in the same place, always over the painted one: its back sheet meets the pipe where the painted one does, so that the pipe above it is not touched. The clip is three quarters of its painted size.
# The wall is mended as behind the binoculars. The pipe behind the bundle is the pipe itself, from 76 rows further down, in the light of where it now is. (See envelopes in play/src/chapter3-sets.js.)
POST = [  # the outside of the bundle, in the picture's pixels
    (1330.7, 476), (1344, 469.3), (1347, 457), (1351.7, 441.5), (1363, 444.7), (1366.5, 443), (1370, 443.5), (1378, 446.2), (1392, 450.2), (1401, 447.2), (1408.5, 445.5), (1410.3, 447), (1413.5, 455.5), (1417, 457.2), (1420, 456.8), (1422.5, 458.5), (1423.3, 461.5),
    (1422.3, 468), (1420.5, 476), (1425, 490), (1428, 497.7), (1414, 503.5), (1405, 507), (1403.5, 514), (1402.3, 520.3), (1395, 519.5), (1382, 516), (1374, 518.7), (1360, 523), (1349.7, 527), (1344, 514), (1339, 504.5), (1334.5, 501), (1330.7, 497), (1332, 491.5), (1334, 487), (1331.2, 480)]
FOLDS = [([(1344, 469.3), (1360, 462.7), (1375, 457.7), (1392, 450.4)], 1.6), ([(1413.5, 455.5), (1420.5, 476)], 1.6), ([(1334, 487), (1339, 504.5)], 1.6), ([(1382, 516), (1405, 507)], 1.75),  # the edges of the one on top, over the others
         ([(1332.5, 476.5), (1337, 480.3), (1350, 484), (1370, 489), (1380.5, 491.6), (1384, 490.3), (1391, 480.5), (1403, 462.5), (1409, 450)], 1.4), ([(1369.5, 490), (1360, 505.5), (1352.5, 519)], .8), ([(1391.5, 481.6), (1406, 486.8), (1421, 493.2)], .8)]  # its flap, and its two seams
CLIP = [(1370.7, 453), (1378.3, 449.7), (1380.2, 453), (1382, 462.3), (1383.2, 464.8), (1382, 466), (1376, 467.3), (1374.2, 466.6), (1372.6, 460)]
POST_HOLE = [(1326.5, 474), (1341, 466), (1348, 438), (1364, 440), (1372, 442), (1373, 446), (1383, 446), (1391, 446), (1397, 439), (1412, 438), (1417, 450), (1424, 451), (1430, 459), (1429, 473), (1437, 499), (1435, 507), (1411, 519), (1406, 526), (1391, 528), (1391, 537), (1354, 538), (1352, 530), (1346, 529), (1336, 507), (1327, 500), (1329, 488)]  # it and its shadow
def post():
    x0, y0, x1, y1 = box = (1322, 404, 1440, 660); k = 283 * .172 / 84; AX, AY = 1378, 446; down = 76  # k: of its painted size
    im = Image.open(at('crane-cab-2')).convert('RGB'); a = np.asarray(im.crop(box)).astype(float); h, w = a.shape[:2]
    def mask(q, s=1, ax=0, ay=0, bx=0, by=0):  # the inside of a line drawn round something, made s times as large about ax, ay, which comes to lie at bx, by
        m = Image.new('L', (w * 8, h * 8), 0); ImageDraw.Draw(m).polygon([(((x - ax) * s + bx - x0) * 8, ((y - ay) * s + by - y0) * 8) for x, y in q], fill=255); return np.asarray(m.resize((w, h), Image.LANCZOS))[..., None] / 255.
    def blur(v, r):
        q = np.exp(-(np.arange(-int(3 * r + 1), int(3 * r + 1) + 1) / r) ** 2 / 2); q /= q.sum(); n = len(q) // 2; v = np.pad(v, [(n, n)] * 2 + [(0, 0)] * (v.ndim - 2))
        return np.apply_along_axis(np.convolve, 1, np.apply_along_axis(np.convolve, 0, v, q, 'valid'), q, 'valid')
    cover = mask(POST_HOLE); hole = cover[..., 0] > .02
    # what is wall and nothing else: not the hole, the lamp's foot and its shadow, the pipe and its shadow and its clip, the sill, the binoculars, or any line of ink
    lum = a.mean(2); other = np.zeros((h, w), bool); pipe = slice(1367 - x0, 1393 - x0)
    other[:, pipe] = 1; other[:420 - y0, 1350 - x0:1408 - x0] = 1; other[545 - y0:562 - y0, 1360 - x0:1396 - x0] = 1; other[572 - y0:, :1362 - x0] = 1; other[515 - y0:, 1427 - x0:] = 1
    ok = ~hole & ~other; near = blur(np.where(ok, lum, 0), 6) / np.maximum(blur(ok * 1., 6), 1e-3); ink = ok & (lum < near - 17)
    ok &= ~(np.asarray(Image.fromarray((ink * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3))) > 0)
    low = blur(a * ok[..., None], 5) / np.maximum(blur(ok * 1., 5)[..., None], 1e-3)
    v = np.where(ok[..., None], low, a[ok].mean(0)); free = ~ok  # the wash
    for step in (16, 8, 4, 2, 1):
        for _ in range(1500):
            q = np.pad(v, ((step, step), (step, step), (0, 0)), 'edge'); m = (q[2 * step:, step:-step] + q[:-2 * step, step:-step] + q[step:-step, 2 * step:] + q[step:-step, :-2 * step]) / 4; v[free] = m[free]
    fine = a - low; R = np.random.default_rng(5); n = 22; g = np.zeros_like(a); used = []; tot = np.zeros((h, w, 1)); t = np.sin((np.arange(n) + .5) / n * np.pi); W = (t[:, None] * t[None])[..., None]  # the grain
    fit = [(y, x) for y in range(0, h - n) for x in range(0, w - n) if ok[y:y + n, x:x + n].all()]
    for y in range(-n, h, n // 2):
        for x in range(-n, w, n // 2):
            Y0, X0, Y1, X1 = max(0, y), max(0, x), min(h, y + n), min(w, x + n)
            if Y1 <= Y0 or X1 <= X0 or not hole[Y0:Y1, X0:X1].any(): continue
            best = max((fit[i] for i in R.integers(0, len(fit), 40)), key=lambda c: min([abs(c[0] - u[0]) + abs(c[1] - u[1]) for u in used[-60:]] + [99])); used.append(best)
            p = fine[best[0]:best[0] + n, best[1]:best[1] + n]; p = np.rot90(p, 2) if R.random() < .5 else p; p = p - p.mean((0, 1)); s = (slice(Y0 - y, Y1 - y), slice(X0 - x, X1 - x))
            g[Y0:Y1, X0:X1] += (p * W)[s]; tot[Y0:Y1, X0:X1] += (W ** 2)[s]
    g = g / np.sqrt(np.maximum(tot, 1e-3)); made = v + g
    # the pipe, with its two lines and its shadow, from further down
    r = slice(462 - y0, 541 - y0); r2 = slice(r.start + down, r.stop + down); edge = np.clip(np.minimum(np.arange(26) + .5, 25.5 - np.arange(26)) / 4, 0, 1)[None, :, None]
    made[r, pipe] = made[r, pipe] * (1 - edge) + a[r2, pipe] * v[r, pipe] / v[r2, pipe] * edge
    cover = np.clip(blur(cover, 1) * 1.6, 0, 1); cover[:446 - y0, 1373 - x0:1390 - x0] = 0; out = a + (made - a) * cover
    # the bundle at its true size. Its shadow is as dark as the painted one's
    dark = np.median((a / v)[528 - y0:532 - y0, 1358 - x0:1368 - x0], (0, 1)); body = mask(POST, k, AX, AY, AX, AY)
    cast = blur(np.roll(body, (5, 4), (0, 1)), .8); cast[:449 - y0] *= 0; out *= 1 - cast * (1 - dark)
    def small(s, ax, ay, bx, by): return np.asarray(im.resize((w * 4, h * 4), Image.BICUBIC, ((x0 - bx) / s + ax, (y0 - by) / s + ay, (x1 - bx) / s + ax, (y1 - by) / s + ay)).resize((w, h), Image.BOX)).astype(float)
    def lines(s, ax, ay, bx, by, q): return strokes((w, h), s, ax - (bx - x0) / s, ay - (by - y0) / s, [l for l, _ in q], [z for _, z in q], (36, 26, 13))
    here = (k, AX, AY, AX, AY); there = (.75, 1377, 458, 1377.4, 454.4); rough = np.clip(g, -25, 25) * .45
    out = out * (1 - body) + (small(*here) + rough) * body
    tone, much = lines(*here, [(POST + POST[:2], 1.75)] + FOLDS[:5]); out = out * (1 - much) + tone * much; all_ = np.maximum(body, much)
    tone, much = lines(*here, FOLDS[5:]); out = out * (1 - much * .7) + tone * much * .7
    clip = mask(CLIP, *there); out = out * (1 - clip) + small(*there) * clip; tone, much = lines(*there, [(CLIP + CLIP[:2], 1.5), ([(1374, 464.8), (1382, 462.3)], 1.2)]); out = out * (1 - much) + tone * much
    keep = np.maximum(np.maximum(cover, all_), cast)[..., 0] > .02; res = Image.fromarray(np.clip(out + .5, 0, 255).astype('uint8')); res.putalpha(Image.fromarray((keep * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.7)))
    res.crop((0, 432 - y0, 1440 - x0, 544 - y0)).save(os.path.join(OUT, 'cab-envelopes.webp'), lossless=True, exact=True)
post()
# nothing, so that the game takes each place for a finished picture and puts no paper grain of its own over it: on a night sky that is snow. Chapter one's places have the same
for name in ('crane-quay-line', 'crane-cab-line'):
    Image.new('RGBA', (4, 4), (0, 0, 0, 0)).save(os.path.join(OUT, name + '.webp'), lossless=True, exact=True)
print(sorted(os.listdir(OUT)))
