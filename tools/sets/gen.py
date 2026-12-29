# python3 -I tools/sets/gen.py : the shop from the generated pictures, cut into the same slots. Played with ?art=gen, and the box with ?art=box.
# Reads art-sources/generated/, writes play/art/gen/*.png and the "gen/..." entries of play/art/art.json. The drawn set is not touched.
import glob, json, os
import numpy as np
from collections import deque
from PIL import Image, ImageDraw, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); SRC = R + '/art-sources/generated/'; OUT = R + '/play/art/'; ent = {}
for old_ in glob.glob(OUT + 'gen/*'): os.remove(old_)
PX, X0, ROW0 = 207, 30, 657 # the door is 2.1 m, which makes a metre 207 pixels; column 30 is x = 0 and row 657 is the foot of the wall
load = lambda n: np.asarray(Image.open(SRC + n).convert('RGB')).astype(float)
step = lambda a, lo, hi: np.clip((a - lo) / (hi - lo), 0, 1)
def save(id, rgb, al, **o): Image.fromarray(np.dstack([rgb, al * 255]).round().clip(0, 255).astype('uint8')).save(OUT + 'gen/' + id + '.webp', quality=92, method=6); ent['gen/' + id] = {'file': 'gen/' + id + '.webp', **o}
def spread(open_, seeds): # everything that can be reached from the seeds without crossing a line
    h, w = open_.shape; got = np.zeros((h, w), bool); q = deque(s for s in seeds if open_[s])
    for s in q: got[s] = True
    while q:
        y, x = q.popleft()
        for v, u in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= v < h and 0 <= u < w and open_[v, u] and not got[v, u]: got[v, u] = True; q.append((v, u))
    return got
rim = lambda h, w: [(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)]
poly = lambda size, p: (lambda im: (ImageDraw.Draw(im).polygon(p, fill=255), np.asarray(im) > 0)[1])(Image.new('L', size))
soft = lambda m, r=.7: np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))) / 255
def grow(m, n=3): return np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(n))) > 0

room = load('b-room-tight.webp'); H, W, _ = room.shape; lum = room @ [.3, .59, .11]
def ink(img): # the picture's own dark line: darker than what lies on both sides of it
    L = Image.fromarray((img @ [.3, .59, .11]).clip(0, 255).astype('uint8')); wide = np.asarray(L.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7))).astype(float); l = np.asarray(L).astype(float); return step(wide - l, 22, 62) * (1 - step(l, 105, 150))
line = ink(room); LINE = np.zeros_like(room) + [43, 35, 29]; paper = np.array([194, 162, 122.]); tone = step(np.abs(room - np.asarray(Image.fromarray(room.astype('uint8')).filter(ImageFilter.GaussianBlur(1))) * 0 - paper).max(2), 13, 34)

# what she can take: lifted out, and the place behind it made good
def lift(box, keep=None, foot=True): # inside the box, whatever the outline shuts off from the wall
    x0, y0, x1, y1 = box; m = np.zeros((H, W), bool); c = lum[y0:y1, x0:x1]; m[y0:y1, x0:x1] = ~spread(c > 92, [s for s in rim(*c.shape) if foot or s[0] < c.shape[0] - 6]); return m if keep is None else m & keep
q = lambda ps: [(370 + x / 4, 440 + y / 4) for x, y in ps]
pair = poly((W, H), q([(70, 124), (150, 122), (163, 80), (210, 54), (254, 80), (254, 106), (280, 108), (320, 97), (368, 130), (368, 150), (418, 168), (418, 200), (355, 206), (355, 232), (310, 242), (243, 237), (243, 206), (192, 192), (194, 218), (125, 228), (90, 218), (90, 184), (76, 165)])) & ~poly((W, H), q([(184, 131), (190, 100), (207, 83), (213, 100), (212, 131)]))
takes = {'eighth': (pair, (380, 450, 480, 505), dict(x=.24, y=.232)), 'nail-pair': (lift((816, 246, 918, 410)), (816, 246, 918, 410), dict(x=.26, y=.03)), 'kneeler': (lift((1164, 318, 1274, 452)), (1164, 318, 1274, 452), dict(x=.26, y=.32)), 'lasts': (lift((1110, 226, 1290, 264), foot=False) & poly((W, H), [(1157, 226), (1197, 226), (1197, 266), (1157, 266)]), (1154, 226, 1200, 268), dict(x=.11, y=.195))}
pole = lift((262, 272, 330, 672), poly((W, H), [(262, 272), (310, 285), (330, 672), (308, 672)])); gone = pole.copy()
for id, (m, b, o) in takes.items():
    gone |= m; x0, y0, x1, y1 = b; al = soft(m)[y0:y1, x0:x1]; c = room[y0:y1, x0:x1]
    for name in [id] + (['kneeler-bare'] if id == 'kneeler' else []): save(name + '-colour', c, al, px=PX, **o); save(name + '-line', LINE[y0:y1, x0:x1], line[y0:y1, x0:x1] * al, px=PX, **o)
def upright(a, al): im = Image.fromarray(np.dstack([a, al * 255]).round().clip(0, 255).astype('uint8')).rotate(-5.7, Image.BICUBIC, center=(320, 666)); return np.asarray(im.crop((296, 266, 352, 670))).astype(float)
for n, a, al in (('colour', room, soft(pole)), ('line', LINE, line * soft(pole))): u = upright(a, al); save('boathook-' + n, u[..., :3], u[..., 3] / 255, px=round(398 / 2.2, 1), x=round(24 / (398 / 2.2), 3), y=2.21)
hole = grow(gone, 5); back = room.copy(); bl = line.copy()
for y in range(H): # along the row, from one side of the hole to the other: sill, glass and boards all run that way
    xs = np.flatnonzero(hole[y]); cuts = np.split(xs, np.flatnonzero(np.diff(xs) > 1) + 1) if len(xs) else []
    for r in cuts: a, b = max(0, r[0] - 2), min(W - 1, r[-1] + 2); t = ((r - a) / (b - a))[:, None]; back[y, r] = back[y, a] * (1 - t) + back[y, b] * t; bl[y, r] = bl[y, a] * (1 - t[:, 0]) + bl[y, b] * t[:, 0]
wall = hole.copy(); wall[440:510, 380:490] = False; wall[612:, :] = False; tone = step(np.abs(back - paper).max(2), 13, 34); tone[wall] = 0; bl[wall] = 0
for x0, y0, x1, y1 in ((256, 268, 327, 612), (812, 240, 926, 418), (1164, 324, 1292, 468), (1160, 226, 1194, 264)): tone[y0:y1, x0:x1] = 0; bl[y0:y1, x0:x1] = 0 # and the shadows they left on the wall

# always there: the rail with its hooks, the skirting, the boards. The rest is outline until it is handled
yy, xx = np.mgrid[:H, :W]; there = ((yy < 121) & ~((xx > 1064) & (xx < 1126) & (yy > 72))) | ((yy > 613) & ~((xx > 68) & (xx < 254)) & ~((xx > 1008) & (xx < 1162) & (yy < 684)))
at = dict(x0=round(-X0 / PX, 4), top=round(ROW0 / PX, 4), px=PX)
save('tull-shop-ground', back, tone * there, **at); save('tull-shop-colour', back, tone, **at); save('tull-shop-line', LINE, bl, **at)

# the counter: 3.3 m at its own height, in a room with 2 m to spare. A length is taken out of the middle and the two halves butted
c = load('b-counter.png')[226:556, 176:1172]; w = c.shape[1]; keep = 306; f = 60; a, b = c[:, :keep + f], c[:, w - keep - f:]; t = np.linspace(0, 1, f)[None, :, None]
c = np.concatenate([a[:, :keep], a[:, keep:] * (1 - t) + b[:, :f] * t, b[:, f:]], 1); L = c @ [.3, .59, .11]; out = spread((L > 118) & ((c.max(2) - c.min(2) < 26) | (L > 222)), rim(*L.shape)); save('bench', c, soft(~grow(out, 3), .6), px=296, x=-2.5, y=round(.874, 3), shade=False)

# the ten pairs, each on its own piece
p = load('b-pattens.webp'); L = p @ [.3, .59, .11]; sat = p.max(2) - p.min(2); blank = (L > 236) | ((L > 120) & (sat < 20)); out = spread(blank | (L > 200) & (sat < 26), rim(*L.shape)) | (L > 240) & (sat < 14)
for i, (x, y) in enumerate([(176, 52), (425, 57), (672, 56), (920, 62), (1170, 56), (176, 409), (425, 401), (672, 407), (920, 399), (1170, 402)]):
    m = ~grow(out, 3); x0, x1, y0, y1 = x - 112, x + 112, y - 4, min(756, y + 316); s = m[y0:y1, x0:x1]; body = spread(s, [(int(v), int(u)) for v, u in np.argwhere(s[:14, 96:128]) + [0, 96]]); save(f'hang-{i + 1}', p[y0:y1, x0:x1], soft(body, .6), px=560, x=.2, y=.01, shade=False)

# how that hand's colour dries: a clean piece of its wall with the colour taken out, to lay over the people and over whatever else has to look as if it came out of the same box
def keep(id, rgb, al, **o): Image.fromarray(np.dstack([rgb, al * 255]).round().clip(0, 255).astype('uint8')).save(OUT + 'gen/box-' + id + '.webp', quality=92, method=6); ent['box/' + id] = {'file': 'gen/box-' + id + '.webp', **o}
w_ = load('b-training-room.webp')[300:440, 300:396] @ [.3, .59, .11]; big = np.asarray(Image.fromarray(w_.clip(0, 255).astype('uint8')).resize((288, 420), Image.BICUBIC)).astype(float); big = big / np.percentile(big, 92); big = np.clip(.965 + (big - np.median(big)) * 2.2, .82, 1); big = np.concatenate([big, big[:, ::-1]], 1); WASH = np.concatenate([big, big[::-1]], 0); keep('wash', np.dstack([WASH * 255] * 3), np.ones(WASH.shape))

# ---- the room as a box, ?art=box, from two versions of one picture: full/shop-cleared.jpg is the room, and what full/shop.jpg has more of is what can be taken. The bench and the stove are cut so that he can stand behind them
# Every number is in the pixels of a picture 2000 wide. A larger one of the same room needs nothing changed here: it is read off U.
box = load('full/shop-cleared-2.jpg' if os.path.exists(SRC + 'full/shop-cleared-2.jpg') else 'full/shop-cleared.jpg'); H, W, _ = box.shape; U = W / 2000; s = lambda v: round(v * U); K = 269.4 * U; LINE = np.zeros_like(box) + [43, 35, 29]
P = lambda ps, x=0, y=0, k=1: poly((W, H), [((x + a * k) * U, (y + b * k) * U) for a, b in ps]); o3 = lambda ps: P(ps, 780, 580, 1 / 3); o2 = lambda ps: P(ps, 1340, 300, .5); o5 = lambda ps: P(ps, 1105, 430, .2)
def cutout(id, m, b, ax, ay, img=box, two=False, **o): # two: a thing that waits in outline first
    x0, y0, x1, y1 = (s(v) for v in b); a_ = soft(m, .8 * U)[y0:y1, x0:x1]; o.update(px=K, x=round((ax * U - x0) / K, 4), y=round((ay * U - y0) / K, 4)); keep(id + ('-colour' if two else ''), img[y0:y1, x0:x1], a_, **o)
    if two: keep(id + '-line', LINE[y0:y1, x0:x1], ink(img)[y0:y1, x0:x1] * a_, **o)
bench = o3([(168, 520), (178, 490), (205, 490), (212, 514), (230, 515), (265, 465), (283, 466), (283, 490), (318, 447), (360, 447), (358, 310), (372, 290), (374, 247), (395, 241), (560, 233), (472, 186), (478, 180), (578, 232), (690, 227), (697, 250), (697, 278), (714, 285), (714, 450), (770, 448), (772, 425), (850, 408), (890, 428), (950, 425), (978, 470), (984, 474), (980, 398), (1010, 375), (1100, 362), (1195, 360), (1208, 385), (1210, 445), (1238, 478), (1262, 440), (1290, 340), (1400, 312), (1450, 290), (1540, 288), (1572, 310), (1590, 390), (1622, 512), (1647, 548), (1647, 590), (1593, 592), (1593, 972), (1535, 972), (1517, 950), (1517, 872), (1497, 850), (1497, 868), (1436, 866), (1436, 835), (840, 835), (844, 955), (800, 966), (410, 962), (408, 870), (360, 868), (352, 973), (290, 975), (286, 592), (245, 592), (243, 608), (215, 608), (213, 566), (204, 566), (209, 712), (178, 716), (182, 566), (168, 562)]) & ~(
    o3([(404, 646), (1264, 646), (1264, 700), (1275, 760), (1290, 700), (1288, 646), (1436, 646), (1436, 787), (840, 787), (840, 740), (822, 675), (438, 675), (406, 745)]) | o3([(1498, 646), (1530, 646), (1518, 830), (1518, 790), (1498, 748)]) | o3([(390, 262), (400, 253), (640, 243), (684, 242), (690, 278), (652, 280), (640, 268), (600, 250), (590, 252), (628, 276), (460, 284), (390, 291)]) | o3([(358, 646), (360, 646), (362, 780), (358, 790)]))
stove = o2([(203, 72), (274, 72), (274, 382), (278, 395), (274, 660), (276, 740), (284, 716), (292, 703), (362, 703), (375, 722), (373, 752), (365, 768), (380, 790), (380, 830), (370, 848), (437, 852), (437, 864), (420, 868), (420, 1095), (428, 1110), (425, 1150), (437, 1182), (408, 1185), (398, 1128), (215, 1128), (200, 1175), (190, 1185), (167, 1182), (173, 1105), (145, 1132), (122, 1130), (120, 862), (108, 836), (112, 824), (197, 820), (196, 803), (203, 798)]) & ~o2([(298, 717), (360, 717), (366, 735), (358, 762), (320, 742), (296, 762), (286, 745)])
nail = o3([(1622, 88), (1634, 84), (1650, 95), (1658, 118), (1660, 160), (1674, 240), (1660, 290), (1640, 319), (1622, 316), (1604, 290), (1584, 240), (1602, 170), (1606, 110)]) | o3([(1737, 88), (1748, 84), (1763, 95), (1771, 118), (1775, 160), (1788, 240), (1775, 290), (1755, 319), (1737, 316), (1718, 290), (1698, 240), (1712, 170), (1718, 110)])
last = o5([(945, 200), (985, 95), (1002, 92), (1003, 76), (1016, 68), (1028, 76), (1032, 92), (1050, 94), (1066, 150), (1094, 205), (1078, 240), (966, 240)])
room2 = box.copy(); x0, x1, y0, y1 = s(824), s(1336), s(698), s(912); src = box[y0:y1, s(712):s(800)]; src = np.concatenate([src, src[:, ::-1]], 1); src = np.concatenate([src] * (1 + (x1 - x0) // src.shape[1]), 1)[:, :x1 - x0] # wall, skirting and boards from the left of it, laid behind where the bench was
old = grow(P([(826, 735), (1336, 735), (1336, 802), (1312, 802), (1312, 908), (826, 908)]), 5) | grow(bench, 9); old &= ~P([(1311, 828), (1318, 817), (1328, 813), (1343, 803), (1420, 803), (1420, 920), (1311, 895)]); m = soft(old, 2.2 * U)[y0:y1, x0:x1, None]; room2[y0:y1, x0:x1] = room2[y0:y1, x0:x1] * (1 - m) + src * m
over = grow(bench, 9); over[s(702):] = False
def mend(m, img): # glass, sill, wall and shelf all run along the row
    for y in np.flatnonzero(m.any(1)):
        xs = np.flatnonzero(m[y])
        for r in np.split(xs, np.flatnonzero(np.diff(xs) > 1) + 1): a, b = r[0] - 3, r[-1] + 3; t = ((r - a) / (b - a))[:, None]; img[y, r] = img[y, a - 2:a + 1].mean(0) * (1 - t) + img[y, b:b + 3].mean(0) * t
for m in (over, grow(nail, 7), grow(last, 7)): mend(m, room2)
in_ = np.zeros((H, W), bool); in_[s(109):s(1016), s(79):s(1921)] = True; pap = np.median(box[s(1050):, s(200):s(1800)].reshape(-1, 3), 0); al = np.where(in_, 1, step(np.abs(box - pap).max(2), 22, 48)); o = dict(x0=round(-79 * U / K, 4), top=round(848 * U / K, 4), px=K) # the margin is the game's own paper, with the corner marks left on it
keep('tull-shop-ground', room2, al, **o); cutout('bench', bench, (830, 630, 1335, 910), 1086, 904, shade=False); cutout('stove', stove, (1385, 325, 1565, 900), 79, 848, shade=False)
cutout('nail-pair', nail, (1300, 602, 1382, 692), 1342, 612, two=True); cutout('lasts', last, (1285, 438, 1332, 486), 1308, 478, two=True)
# what is in the one picture and not in the other. Only inside these boxes: the maker of the pictures also redraws small things nobody asked about
more = load('full/shop.jpg'); df = Image.fromarray(np.abs(more - load('full/shop-cleared.jpg')).max(2).astype('uint8')).filter(ImageFilter.GaussianBlur(2)); df = Image.fromarray(((np.asarray(df) > 22) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(25)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7)); df = np.asarray(df) > 0
for id, (x, y, w, h), ax, ay in (('pole', (423, 464, 54, 270), 442, 480), ('kneeler', (1699, 629, 131, 158), 1765, 645), ('kneeler-bare', (1699, 629, 131, 158), 1765, 645), ('eighth', (628, 650, 168, 84), 712, 690), ('boots', (726, 803, 135, 109), 726, 905), ('boots-gone', (726, 803, 135, 109), 726, 905), ('joris', (268, 912, 176, 89), 356, 990)):
    b = (x - 4, y - 4, x + w + 4, y + h + 4); m = np.zeros((H, W), bool); m[s(b[1]):s(b[3]), s(b[0]):s(b[2])] = df[s(b[1]):s(b[3]), s(b[0]):s(b[2])]; cutout(id, m, b, ax, ay, img=more, two=True)
    if id == 'eighth': # in the hand it comes without the felt, and without the felt's outline
        r_ = m & ~grow(more[..., 1] > more[..., 0] + 1, 5) & (np.indices((H, W))[0] < s(702)) & (np.indices((H, W))[1] < s(762)); r_ = np.asarray(Image.fromarray((r_ * 255).astype('uint8')).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(9))) > 0; cutout('eighth-held', r_ & m, b, ax, ay, img=more, two=True)
for id in ('boathook-line', 'boathook-colour'): ent['box/' + id] = ent['gen/' + id] # the whole pole, for the hand
base = json.load(open(OUT + 'art.json')) # the card is mine, put into that hand's ink and wash: neither picture has one
for part in ('', '-colour', '-line'):
    if 'not-for-sale' + part not in base: continue
    e = base['not-for-sale' + part]; i = np.asarray(Image.open(OUT + e['file']).convert('RGBA')).astype(float); c_ = np.maximum(i[..., :3], [58, 44, 34]); h, w = i.shape[:2]; tex = np.tile(WASH, (1 + h // WASH.shape[0], 1 + w // WASH.shape[1]))[:h, :w, None]; keep('not-for-sale' + part, c_ * tex * [.97, .92, .82], i[..., 3] / 255, **{k: v for k, v in e.items() if k not in ('file', 'drawn')})
# ---- the quay, from the present-day street. The steps stand in profile at row 594, where a metre is 96 pixels, and that is where people walk
st = load('full/tide-steps.jpg'); u = st.shape[1] / 1344; paper = np.median(st[-round(25 * u):, 200:-200].reshape(-1, 3), 0); in_ = np.zeros(st.shape[:2], bool); in_[round(34 * u):round(722 * u), round(35 * u):round(1309 * u)] = True; al = np.where(in_, 1, step(np.abs(st - paper).max(2), 22, 48)); o = dict(x0=round(10.52 - 346 / 96, 4), top=round(642 / 96, 4), px=96 * u); keep('quay-ground', st, al, **o)

# ---- Patten Row, house fronts seen flat. The doors make a metre 80 pixels; the foot of the wall is row 858
pr = load('full/patten-row.jpg'); u = pr.shape[1] / 2000; in_ = np.zeros(pr.shape[:2], bool); in_[round(109 * u):round(1016 * u), round(79 * u):round(1921 * u)] = True; paper = np.median(pr[-round(35 * u):, 200:-200].reshape(-1, 3), 0); keep('patten-row-ground', pr, np.where(in_, 1, step(np.abs(pr - paper).max(2), 22, 48)), x0=round(-79 / 80, 4), top=round(858 / 80, 4), px=80 * u)
for id in ('patten-row-line', 'patten-row-colour', 'tull-shop-line', 'quay-line', 'tull-shop-colour', 'quay-colour'): keep(id, np.zeros((4, 4, 3)), np.zeros((4, 4)), x0=0, top=0, px=100) # nothing, so that the drawn room's line does not show through
# ---- the other four places of the first chapter. What stands in front of somebody is cut out; everything else is one flat picture. All in pixels of a picture 2000 wide; play/src/rooms.js has the same scale (k, pixels to a metre where she walks) and foot of the wall (f)
ROOMS = {'training-room': ('training-room.jpg', 250, 853), 'tram-nine': ('tram.jpg', 205, 800), 'weighhouse-lobby': ('weighhouse-lobby.jpg', 223, 855), 'weighhouse-stage': ('weighhouse-stage.jpg', 165, 828)}
def fore(img, id, k, box, on, off=()): # a piece that lies exactly over itself: its origin is the left frame at the foot of nothing, (79, 0)
    h, w, _ = img.shape; u = w / 2000; pl = lambda p: poly((w, h), [(a * u, b * u) for a, b in p]); m = np.zeros((h, w), bool)
    for p in on: m |= pl(p)
    for p in off: m &= ~pl(p)
    x0, y0, x1, y1 = (round(v * u) for v in box); keep(id, img[y0:y1, x0:x1], soft(m, .8 * u)[y0:y1, x0:x1], px=k * u, x=round((79 * u - x0) / (k * u), 4), y=round(-y0 / (k * u), 4), shade=False); return m
for id, (file, k, f_) in ROOMS.items():
    im = load('full/' + file); h, w, _ = im.shape; u = w / 2000; in_ = np.zeros((h, w), bool); in_[round(109 * u):round(1016 * u), round(79 * u):round(1921 * u)] = True; paper = np.median(im[-round(35 * u):, 200:-200].reshape(-1, 3), 0)
    if id == 'training-room': fore(im, 'bed', k, (120, 695, 685, 995), [[(134, 745), (137, 722), (150, 713), (190, 706), (235, 703), (246, 708), (252, 718), (253, 729), (278, 722), (293, 734), (300, 712), (310, 705), (395, 744), (405, 765), (417, 787), (485, 787), (505, 781), (585, 783), (593, 789), (600, 789), (601, 768), (620, 752), (655, 739), (663, 745), (665, 815), (670, 820), (670, 832), (676, 842), (668, 849), (655, 847), (653, 832), (615, 872), (616, 880), (621, 888), (617, 893), (624, 902), (616, 911), (604, 908), (600, 893), (592, 890), (593, 908), (603, 914), (605, 932), (595, 946), (580, 944), (574, 930), (574, 917), (547, 938), (546, 949), (563, 955), (564, 975), (552, 988), (535, 987), (527, 972), (528, 944), (229, 944), (243, 958), (243, 975), (232, 987), (212, 984), (206, 968), (206, 945), (209, 940), (208, 922), (262, 886), (236, 879), (158, 872), (150, 886), (135, 890), (126, 883), (134, 875)]], [[(342, 910), (428, 910), (428, 904), (464, 904), (508, 922), (340, 922)], [(556, 882), (592, 884), (592, 889), (582, 890), (572, 899)]])
    if id == 'tram-nine':
        reader = [(586, 592), (592, 587), (613, 588), (618, 596), (621, 625), (617, 648), (604, 651), (589, 648), (584, 640)]; pole_ = [(590, 330), (603, 330), (603, 847), (606, 850), (609, 860), (596, 865), (584, 860), (589, 850), (590, 847)]
        fore(im, 'tram-pole-1', k, (575, 310, 630, 870), [pole_, reader, [(588, 400), (609, 400), (609, 415), (588, 415)]])
        fore(im, 'tram-pole-2', k, (1405, 390, 1460, 870), [[(1420, 400), (1440, 400), (1439, 412), (1436, 421), (1437, 847), (1440, 851), (1443, 860), (1431, 865), (1419, 860), (1424, 850), (1424, 421), (1421, 413)], [(1414, 592), (1420, 587), (1448, 588), (1454, 594), (1453, 640), (1449, 650), (1424, 651), (1417, 644)]])
        bag = [(764, 722), (766, 711), (780, 698), (783, 685), (790, 679), (799, 678), (804, 688), (822, 688), (828, 686), (836, 690), (836, 700), (834, 732), (828, 736), (812, 739), (795, 736), (776, 730), (768, 730)]
        m = fore(im, 'handbag', k, (755, 670, 845, 745), [bag], [[(770, 722), (772, 712), (780, 704), (779, 715), (777, 725)]]); ent['box/handbag'].update(x=round(46 / k, 4), y=round(66 / k, 4)) # held by the middle of its foot
        wide = grow(m, 9) | poly((w, h), [(a * u, b * u) for a, b in [(768, 700), (782, 700), (782, 732), (766, 732)]]); src = np.roll(im, round(143 * u), 1) # the seat in front is the same seat, in green
        green = (src[..., 1] > src[..., 2] + 14) & (src[..., 1] > src[..., 0] - 4); lum_ = src @ [.3, .59, .11]; src[green] = np.clip(lum_[green][:, None] * np.array([.92, 1.02, 1.08]), 0, 255)
        a_ = soft(wide, 1.4 * u)[..., None]; im = im * (1 - a_) + src * a_
    if id == 'weighhouse-stage':
        fore(im, 'drape-left', k, (79, 109, 365, 935), [[(79, 109), (343, 109), (343, 700), (346, 780), (351, 870), (357, 920), (330, 922), (312, 920), (290, 924), (262, 920), (238, 928), (205, 931), (180, 925), (160, 922), (140, 919), (110, 924), (79, 921)]])
        fore(im, 'drape-right', k, (1640, 109, 1921, 935), [[(1659, 109), (1921, 109), (1921, 924), (1880, 926), (1830, 926), (1780, 924), (1740, 921), (1720, 924), (1685, 926), (1672, 921), (1645, 922), (1652, 800), (1658, 500)]])
        fore(im, 'desk', k, (1675, 670, 1921, 992), [[(1691, 784), (1784, 780), (1790, 777), (1804, 775), (1804, 768), (1800, 764), (1819, 731), (1787, 700), (1781, 698), (1781, 722), (1775, 728), (1758, 723), (1741, 707), (1748, 698), (1763, 690), (1770, 680), (1779, 676), (1783, 684), (1792, 689), (1793, 698), (1823, 723), (1830, 729), (1828, 736), (1822, 737), (1810, 772), (1824, 784), (1840, 784), (1860, 774), (1905, 785), (1905, 805), (1921, 811), (1921, 824), (1914, 826), (1913, 983), (1897, 983), (1894, 855), (1812, 855), (1810, 985), (1801, 988), (1793, 984), (1793, 852), (1768, 846), (1720, 828), (1708, 825), (1700, 823), (1700, 800), (1691, 796)], [(1688, 860), (1700, 854), (1725, 852), (1755, 855), (1768, 861), (1768, 870), (1762, 877), (1776, 968), (1774, 976), (1766, 977), (1760, 950), (1747, 950), (1745, 960), (1738, 961), (1736, 950), (1720, 950), (1718, 980), (1710, 981), (1710, 943), (1693, 938), (1687, 963), (1680, 962), (1693, 877), (1688, 872)], [(1700, 820), (1709, 822), (1717, 828), (1717, 860), (1700, 860)]], [[(1727, 882), (1733, 882), (1736, 926), (1722, 927)], [(1744, 882), (1753, 882), (1762, 935), (1744, 926)], [(1701, 885), (1712, 885), (1711, 926), (1697, 926)]])
    keep(id + '-ground', im, np.where(in_, 1, step(np.abs(im - paper).max(2), 22, 48)), x0=round(-79 / k, 4), top=round(f_ / k, 4), px=k * u)
    for part in ('-line', '-colour'): keep(id + part, np.zeros((4, 4, 3)), np.zeros((4, 4)), x0=0, top=0, px=100)
for i_ in ent: # these places have no drawn version, so ?art=drawn uses them too
    if i_[4:].startswith(tuple(ROOMS)) or i_ in ['box/' + v for v in ('bed', 'tram-pole-1', 'tram-pole-2', 'handbag', 'drape-left', 'drape-right', 'desk')]: ent[i_]['always'] = True
# Pell's card: seven ruled lines written on, an eighth ruled and left. The writing is only strokes; the game letters what has to be read
ci = Image.new('RGB', (508, 304), (231, 219, 190)); cd = ImageDraw.Draw(ci); rng = np.random.default_rng(8)
for i in range(8):
    y = 46 + i * 32; cd.line([(22, y), (486, y + int(rng.integers(-1, 2)))], fill=(142, 158, 162), width=2)
    if i < 7:
        for a, b in ((34, 34 + int(rng.integers(120, 190))), (268, 268 + int(rng.integers(120, 200)))): xs = np.arange(a, b, 5); cd.line([(int(x), int(y - 9 + rng.integers(-8, 7))) for x in xs], fill=(52, 44, 40), width=2)
cd.line([(2, 2), (505, 3), (504, 301), (3, 300), (2, 2)], fill=(43, 35, 29), width=4); ca = np.asarray(ci).astype(float); keep('index-card', ca * np.tile(WASH, (1 + 304 // WASH.shape[0], 1 + 508 // WASH.shape[1]))[:304, :508, None], np.ones((304, 508)), px=4000, x=.0635, y=.038, shade=False)
f = OUT + 'art.json'; j = {k: v for k, v in json.load(open(f)).items() if not k.startswith(('gen/', 'box/')) or v.get('keep')}; j.update({k: v for k, v in ent.items() if k not in j})
open(f, 'w').write('{\n' + ',\n'.join(' ' + json.dumps(k) + ': ' + json.dumps(v) for k, v in j.items()) + '\n}\n'); print(len(ent), 'pieces in play/art/gen')
