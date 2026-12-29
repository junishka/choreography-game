# The two trams of chapter two, cut out of the developer's pictures: the white round them goes, and the thin ground line under them, and nothing is redrawn.
#   python3 trams.py          reads design/chapter2/art/tram-doors-{shut,open}.jpg and writes play/art/chapter2/tram-{shut,open}.webp, 1770 by 710, in register
# Both take the outline of the one with its doors shut, so that nothing but the doors changes when they open.
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); IN, OUT = os.path.join(HERE, '../../design/chapter2/art'), os.path.join(HERE, '../art/chapter2')
BOX = (114, 204, 1884, 914); ROOF, UNDER = 280, 893  # what is kept; between the arms on the roof and between the wheels it is white too
pics = {n: np.array(Image.open(os.path.join(IN, f'tram-doors-{n}.jpg')).convert('RGB')).astype(float) for n in ('shut', 'open')}
WHEELS = [((448, 509), (461, 491)), ((573, 633), (585, 616)), ((1349, 1408), (1364, 1396)), ((1478, 1538), (1496, 1525))]  # each wheel just over the line, row 904, and just under it, row 911: between the two it is a piece of a circle
def unline(a): # whatever is dark in the line's rows and is not a wheel is the line
    for y in range(904, 911):
        t, keep = ((y - 904) / 7) ** 1.6, np.zeros(a.shape[1], bool)
        for (l, r), (L, R) in WHEELS: keep[round(l + (L - l) * t):round(r + (R - r) * t) + 1] = True
        a[y][~keep] = 255
    a[911:][a[911:].min(axis=2) > 200] = 255; return a
for a in pics.values(): unline(a)
dark = pics['shut'].min(axis=2); rows = np.arange(len(dark))[:, None]; bare = (dark > np.where(rows < ROOF - 6, 214, 240))  # the white between the arms on the roof is not quite white
bare = bare.astype(np.uint8) * 255
im = Image.fromarray(bare).copy(); ImageDraw.floodfill(im, (2, 2), 128); out = np.array(im) == 128
out |= (bare > 0) & ((rows < ROOF) | (rows > UNDER))
near = np.array(Image.fromarray(out.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(7))) > 0
alpha = np.where(near, np.clip((250 - dark) / (250 - 60), 0, 1), 1.0); alpha[out] = 0  # the outline is ink on white: how dark it is there is how much of it is there
for n, a in pics.items():
    k = np.maximum(alpha, .02)[..., None]; c = np.clip((a - 255 * (1 - k)) / k, 0, 255); c[alpha == 0] = (40, 34, 30)
    Image.fromarray(np.dstack([c, alpha * 255]).round().astype(np.uint8), 'RGBA').crop(BOX).save(os.path.join(OUT, f'tram-{n}.webp'), quality=90, method=6, exact=True)
    print(f'tram-{n}.webp', os.path.getsize(os.path.join(OUT, f'tram-{n}.webp')))
