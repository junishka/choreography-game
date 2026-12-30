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

for name, src in (('crane-quay', 'crane-quay-2'), ('crane-cab', 'crane-cab-2')):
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
# nothing, so that the game takes each place for a finished picture and puts no paper grain of its own over it: on a night sky that is snow. Chapter one's places have the same
for name in ('crane-quay-line', 'crane-cab-line'):
    Image.new('RGBA', (4, 4), (0, 0, 0, 0)).save(os.path.join(OUT, name + '.webp'), lossless=True, exact=True)
print(sorted(os.listdir(OUT)))
