# The stand-ins for chapter three's pictures: the quay under the crane, the crane cab, and the three things looked at closely.
# Sized from design/chapter3/pictures.md (crane-quay 3000x1125, crane-cab 2000x1125, close-up cards 680x380).
#   python3 standins3.py          writes play/art/chapter3/*.webp. It leaves alone any name for which there is a .png or .jpg
import os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../art/chapter3')
os.makedirs(OUT, exist_ok=True)

def font(s):
    return ImageFont.load_default(size=s)

def save(im, name):
    if any(os.path.exists(os.path.join(OUT, name + e)) for e in ('.png', '.jpg', '.jpeg')):
        return print('kept', name)
    im.save(os.path.join(OUT, name + '.webp'), quality=86, method=6, exact=True)

def words(d, xy, t, s, c):
    d.text(xy, t, font=font(s), fill=c, anchor='mm')

def frame(d, w, h):
    # Tan paper margin with thin ruled frame, matching chapters one and two
    d.rectangle((0, 0, w - 1, 110), fill='#c2a27a')
    d.rectangle((0, 1014, w - 1, h - 1), fill='#c2a27a')
    d.rectangle((0, 0, 78, h - 1), fill='#c2a27a')
    d.rectangle((w - 78, 0, w - 1, h - 1), fill='#c2a27a')
    d.rectangle((79, 111, w - 79, 1013), outline='#352d28', width=3)

def draw_quay():
    W, H = 3000, 1125
    im = Image.new('RGB', (W, H), '#c2a27a')
    d = ImageDraw.Draw(im)
    # Inner picture: x 79..2921, y 111..1013
    L, T, R, B = 79, 111, W - 79, 1013
    # Night sky (upper-left quiet for speech & slip)
    d.rectangle((L, T, R, 520), fill='#222833')
    # Far bank silhouette
    d.rectangle((L, 500, R, 560), fill='#191e26')
    d.rectangle((1820, 468, 2060, 560), fill='#151a22')
    # Dark river with subtle reflections
    d.rectangle((L, 560, R, 765), fill='#161d27')
    for rx in range(200, 2800, 190):
        d.line((rx, 600, rx + 70, 600), fill='#243040', width=3)
        d.line((rx + 30, 665, rx + 110, 665), fill='#1f2a38', width=2)
    # Quay stone wall edge (y 765..785)
    d.rectangle((L, 762, R, 784), fill='#4a4845', outline='#262321', width=2)
    # Wet concrete outside the crane legs, drier paler concrete underneath (x 431..2511)
    d.rectangle((L, 784, R, B), fill='#3a3d42')
    d.rectangle((431, 784, 2511, B), fill='#5b5a55')
    # Subtle warm pool of lamplight on concrete under beam
    d.ellipse((780, 795, 2240, 1005), fill='#6b6557')

    # High steel beam across top between the two crane legs
    d.rectangle((390, T, 2560, 205), fill='#2f3237', outline='#1b1d20', width=3)
    # Overhead lamp fixture under beam
    d.polygon(((1430, 205), (1560, 205), (1590, 240), (1400, 240)), fill='#2b2724', outline='#171514')

    # Two massive worn orange-red container crane legs (x ~ 2.2m = q 431, x ~ 15.2m = q 2511)
    for cx in (400, 2510):
        d.rectangle((cx - 58, T, cx + 58, 845), fill='#9b4c32', outline='#2c1d18', width=4)
        # Diagonal cross bracing on leg
        for y0 in range(210, 810, 130):
            d.line((cx - 52, y0, cx + 52, y0 + 115), fill='#783924', width=6)
            d.line((cx + 52, y0, cx - 52, y0 + 115), fill='#783924', width=6)
        # Heavy steel foot pad
        d.rectangle((cx - 80, 832, cx + 80, 868), fill='#3e3a38', outline='#1e1c1b', width=3)

    # Steel ladder with safety hoops on the left leg (q ~ 487)
    lx = 485
    d.line((lx - 18, T, lx - 18, 855), fill='#33373d', width=5)
    d.line((lx + 18, T, lx + 18, 855), fill='#33373d', width=5)
    for ry in range(150, 850, 32):
        d.line((lx - 18, ry, lx + 18, ry), fill='#4a4f57', width=4)
    for hy in range(220, 660, 95):
        d.arc((lx - 42, hy - 14, lx + 42, hy + 14), 0, 360, fill='#3d4249', width=3)

    # Upturned crate with flask against the left leg (q ~ 575)
    d.rectangle((535, 795, 625, 860), fill='#6f583f', outline='#2d231b', width=3)
    d.rectangle((572, 756, 594, 795), fill='#7b858b', outline='#262a2d', width=2)

    # Flat black rubber conveyor belt in the middle: x 5.8..11.8 m -> q 1007..1967, z 1.7..3.4 -> r 856..932
    d.polygon(((1025, 856), (1950, 856), (1985, 938), (990, 938)), fill='#26272a', outline='#151618', width=3)
    # Worn grey streak along middle of belt
    d.polygon(((1045, 876), (1935, 876), (1955, 918), (1025, 918)), fill='#393b3f')

    # Coil of pale rope (x 12.6m -> q 2095) and squat iron bollard (x 13.5m -> q 2239)
    for r in (44, 34, 24):
        d.ellipse((2095 - r, 892 - r * 0.42, 2095 + r, 892 + r * 0.42), outline='#c4b594', width=6)
    bx, by = 2239, 882
    d.rectangle((bx - 28, by - 58, bx + 28, by + 4), fill='#232528', outline='#111214', width=3)
    d.ellipse((bx - 34, by - 72, bx + 34, by - 46), fill='#32363b', outline='#111214', width=3)
    d.arc((bx - 28, by - 68, bx + 10, by - 50), 150, 320, fill='#7a828a', width=4)  # worn shiny on one side

    # Chalk tally marks on the right leg (no words, only strokes: 3 vs 11)
    tx = 2470
    for i in range(3):
        d.line((tx + i * 10, 680, tx + i * 10 + 2, 706), fill='#ded7c5', width=3)
    for i in range(11):
        gx = tx + (i // 5) * 34 + (i % 5) * 6
        if i % 5 == 4:
            d.line((gx - 24, 742, gx + 4, 720), fill='#ded7c5', width=3)
        else:
            d.line((gx, 718, gx + 1, 744), fill='#ded7c5', width=3)

    frame(d, W, H)
    words(d, (W / 2, 1055), 'crane-quay, stand-in (3000 x 1125)', 22, '#6c5a44')
    save(im, 'crane-quay')

def draw_cab():
    W, H = 2000, 1125
    im = Image.new('RGB', (W, H), '#c2a27a')
    d = ImageDraw.Draw(im)
    L, T, R, B = 79, 111, W - 79, 1013
    # Cab steel interior surround
    d.rectangle((L, T, R, B), fill='#353d47')
    # Wide back window (night river, rain, far bank)
    d.rectangle((160, 175, 1840, 650), fill='#1c2430', outline='#1b1f24', width=5)
    # Far bank and single tiny lit window
    d.rectangle((160, 470, 1840, 520), fill='#141922')
    d.rectangle((160, 520, 1840, 650), fill='#131a24')
    d.rectangle((1280, 488, 1296, 502), fill='#f2d27a')  # one small yellow window across the river
    # Window mullions and subtle rain streaks
    for mx in (640, 1200):
        d.line((mx, 175, mx, 650), fill='#242a32', width=8)
    for rx in range(210, 1800, 65):
        d.line((rx, 200, rx - 18, 430), fill='#2a3545', width=2)

    # Narrow bare metal window sill along whole length at waist height (y ~ 650..682)
    d.rectangle((150, 650, 1850, 686), fill='#5d6670', outline='#23282e', width=4)

    # Cab floor (y 870..1013)
    d.rectangle((L, 870, R, B), fill='#3d4248', outline='#22262a', width=4)

    # Glass floor panel at left (in front of Noor's seat: q 260..690, y 875..995)
    d.polygon(((280, 875), (670, 875), (720, 995), (220, 995)), fill='#1d2733', outline='#252a30', width=5)
    # Tiny lit quay and black water visible far below through glass floor
    d.polygon(((330, 895), (620, 895), (650, 965), (300, 965)), fill='#293138')
    d.rectangle((420, 912, 550, 942), fill='#5e5848')

    # Driver's seat in middle-left facing left (x ~ 2.05m -> q 694)
    sx = 710
    d.rectangle((sx - 35, 765, sx + 45, 875), fill='#282b30', outline='#15171a', width=3)  # base
    d.rectangle((sx - 68, 725, sx + 52, 768), fill='#5e4d3e', outline='#241e18', width=3)  # flat worn cushion
    d.rectangle((sx + 25, 585, sx + 62, 735), fill='#524336', outline='#241e18', width=3)  # backrest
    # Two short control levers with round black knobs
    for lx in (sx - 65, sx - 32):
        d.line((lx, 730, lx - 12, 668), fill='#2b2e33', width=6)
        d.ellipse((lx - 22, 654, lx - 2, 674), fill='#17191c')

    # Egg cup with 3 pencils on left sill (x 1.25m -> q 454)
    ex, ey = 454, 650
    d.polygon(((ex - 16, ey - 32), (ex + 16, ey - 32), (ex + 11, ey - 4), (ex - 11, ey - 4)), fill='#efe8d5', outline='#332d28', width=2)
    d.line((ex - 15, ey - 28, ex + 15, ey - 28), fill='#3a6191', width=3)
    for dx, dy in ((-8, -58), (0, -64), (9, -54)):
        d.line((ex + dx // 2, ey - 30, ex + dx, ey + dy), fill='#b8893c', width=4)

    # Small warm lamp + fat square envelope tucked behind it (x 3.55m -> q 1144)
    lx, ly = 1144, 520
    d.rectangle((lx - 34, ly - 24, lx + 30, ly + 26), fill='#d9cca7', outline='#3b3329', width=2)  # envelope
    d.ellipse((lx - 18, ly + 10, lx + 26, ly + 52), fill='#f2d68d', outline='#4a3d28', width=3)  # small warm lamp

    # Flask on right sill (x 4.10m -> q 1309)
    fx, fy = 1309, 650
    d.rectangle((fx - 13, fy - 56, fx + 13, fy - 2), fill='#788287', outline='#23272a', width=2)
    d.rectangle((fx - 14, fy - 66, fx + 14, fy - 54), fill='#4a4e52', outline='#23272a', width=2)

    # Black binoculars hanging on a hook (x 4.45m -> q 1414)
    bx, by = 1414, 520
    d.ellipse((bx - 22, by, bx - 2, by + 44), fill='#222529', outline='#101214', width=3)
    d.ellipse((bx + 2, by, bx + 22, by + 44), fill='#222529', outline='#101214', width=3)
    d.line((bx, by - 26, bx - 10, by + 4), fill='#2a2d30', width=3)
    d.line((bx, by - 26, bx + 10, by + 4), fill='#2a2d30', width=3)

    # Radio on far right wall (x 4.85m -> q 1534)
    d.rectangle((1515, 560, 1575, 620), fill='#292d33', outline='#141618', width=3)

    # Square floor hatch and top of ladder at far right (x 5.20m -> q 1639)
    d.polygon(((1575, 882), (1745, 882), (1780, 965), (1545, 965)), fill='#1e2226', outline='#4f565e', width=4)
    for ry in (896, 922, 948):
        d.line((1615, ry, 1710, ry), fill='#67707a', width=4)

    frame(d, W, H)
    words(d, (W / 2, 1055), 'crane-cab, stand-in (2000 x 1125)', 22, '#6c5a44')
    save(im, 'crane-cab')

def card(name, label, draw, w=680, h=380, bg='#e2d6b6'):
    im = Image.new('RGB', (w, h), bg)
    d = ImageDraw.Draw(im)
    draw(d)
    words(d, (w / 2, h - 18), label + ', stand-in', 17, '#7e6c50')
    save(im, name)

def draw_cards():
    # 1. Egg cup (two sides)
    def egg_a(d):
        d.rectangle((0, 0, 680, 265), fill='#222b38')
        d.rectangle((0, 265, 680, 380), fill='#626a73')
        # Egg cup
        d.polygon(((270, 185), (410, 185), (382, 295), (298, 295)), fill='#f3ecda', outline='#38312b', width=3)
        d.rectangle((306, 295, 374, 315), fill='#e8dfc8', outline='#38312b', width=3)
        d.line((272, 198, 408, 198), fill='#3b6496', width=5)
        # 3 pencils
        for (x0, y0, x1, y1, col) in (
            (315, 185, 275, 78, '#c29240'),
            (340, 185, 344, 62, '#9e533b'),
            (366, 185, 404, 86, '#4c695a'),
        ):
            d.line((x0, y0, x1, y1), fill=col, width=10)
            d.line((x0, y0, x1, y1), fill='#2b231d', width=2)
    card('egg-cup-a', 'egg cup with three pencils', egg_a)

    def egg_b(d):
        d.rectangle((0, 0, 680, 240), fill='#222b38')
        d.rectangle((0, 240, 680, 380), fill='#626a73')
        # Empty egg cup on its side
        d.polygon(((240, 210), (430, 195), (450, 305), (255, 315)), fill='#f3ecda', outline='#38312b', width=3)
        d.ellipse((218, 208, 278, 316), fill='#dcd3bc', outline='#38312b', width=3)
        d.arc((226, 212, 286, 314), 260, 100, fill='#3b6496', width=6)
    card('egg-cup-b', 'empty egg cup on its side', egg_b)

    # 2. Noor's envelope (fat square cheap envelope, dark blue metal surface, lighthouse stamp)
    def env_a(d):
        d.rectangle((0, 0, 680, 380), fill='#243140')
        d.rectangle((140, 42, 540, 336), fill='#dfd3b4', outline='#3b3329', width=3)
        # Faded lighthouse stamp in upper right
        d.rectangle((468, 62, 518, 122), fill='#c8d1cf', outline='#6a706c', width=2)
        d.polygon(((488, 114), (498, 114), (495, 76), (491, 76)), fill='#8a5848')
        d.ellipse((489, 70, 497, 78), fill='#e8cf7d')
    card('noor-envelope-a', 'envelope to Piet', env_a, bg='#243140')

    def env_b(d):
        d.rectangle((0, 0, 680, 380), fill='#243140')
        d.rectangle((140, 42, 540, 336), fill='#dfd3b4', outline='#3b3329', width=3)
        d.line((140, 42, 340, 195, 540, 42), fill='#3b3329', width=3)
        # Strip of brown tape across flap
        d.rectangle((272, 168, 408, 212), fill='#9e784b', outline='#5e4529', width=2)
    card('noor-envelope-b', 'envelope back, brown tape', env_b, bg='#243140')

    # 3. Through the binoculars (one side)
    def binoc(d):
        d.rectangle((0, 0, 680, 380), fill='#0d1014')
        # Two overlapping circular lenses
        d.ellipse((70, 26, 400, 356), fill='#1c2129', outline='#2e343e', width=4)
        d.ellipse((280, 26, 610, 356), fill='#1c2129', outline='#2e343e', width=4)
        # Lit school classroom window in the middle
        d.rectangle((220, 96, 460, 286), fill='#ebd08d', outline='#2a241e', width=4)
        # Low table + small upside-down chairs + big teacher chair + exercise books
        d.rectangle((245, 224, 345, 240), fill='#8c6742', outline='#3b2a19', width=2)
        for cx in (260, 305):
            d.rectangle((cx, 196, cx + 26, 224), fill='#a67c52', outline='#3b2a19', width=2)
            d.line((cx + 4, 178, cx + 4, 196), fill='#3b2a19', width=3)
            d.line((cx + 22, 178, cx + 22, 196), fill='#3b2a19', width=3)
        # Teacher desk + pile of books + empty chair
        d.rectangle((365, 216, 446, 266), fill='#735334', outline='#2f2014', width=2)
        d.rectangle((376, 198, 412, 216), fill='#5d7285', outline='#25303b', width=2)
        d.rectangle((420, 172, 442, 250), fill='#593e26', outline='#26190f', width=2)
        # Window crossbars
        d.line((340, 96, 340, 286), fill='#2a241e', width=4)
        d.line((220, 188, 460, 188), fill='#2a241e', width=4)
    card('binoculars-a', 'through the binoculars', binoc, bg='#0d1014')

draw_quay()
draw_cab()
draw_cards()
print('chapter3 art:', sorted(os.listdir(OUT)))
