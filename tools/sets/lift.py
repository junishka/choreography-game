# python3 -I tools/sets/lift.py full.webp cleared.webp outdir : two versions of one picture, one with the things in it and one without.
# Writes each thing as its own cut-out (piece-1.webp ...) and prints where it was, in pixels of the picture. The cleared picture is the ground they stand on.
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter
full, clear, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); A, B = (np.asarray(Image.open(p).convert('RGB')).astype(float) for p in (full, clear)); assert A.shape == B.shape, 'the two pictures must be the same size'
d = np.abs(A - B).max(2); noise = np.median(d); im = lambda m: Image.fromarray((m * 255).astype('uint8')); f = lambda m, *k: np.asarray([m := m.filter(q) for q in k][-1]) > 127
seed = f(im(d > max(22, noise * 5)), ImageFilter.MedianFilter(3), ImageFilter.MaxFilter(7), ImageFilter.MinFilter(5)); H, W = seed.shape
def blobs(m): # runs joined row to row
    lab = np.zeros(m.shape, int); up = [0]
    def root(a):
        while up[a] != a: a = up[a]
        return a
    for y in range(m.shape[0]):
        r = np.flatnonzero(np.diff(np.r_[0, m[y], 0]))
        for a, b in zip(r[::2], r[1::2]):
            t = {root(q) for q in np.unique(lab[y - 1, max(0, a - 1):b + 1]) if q} if y else set(); n = min(t) if t else len(up)
            if not t: up.append(n)
            for q in t: up[q] = n
            lab[y, a:b] = n
    return np.array([root(i) for i in range(len(up))])[lab]
lab = blobs(seed); n, made = 0, []
for k in np.unique(lab)[1:]:
    m = lab == k
    if m.sum() < 260: continue
    ys, xs = np.where(m); x0, x1, y0, y1 = max(0, xs.min() - 3), min(W, xs.max() + 4), max(0, ys.min() - 3), min(H, ys.max() + 4); m = m[y0:y1, x0:x1]
    outside = blobs(np.pad(~m, 1, constant_values=True)); m = (outside != outside[0, 0])[1:-1, 1:-1] # holes inside a thing belong to it
    n += 1; al = np.asarray(im(m).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))); Image.fromarray(np.dstack([A[y0:y1, x0:x1], al]).astype('uint8')).save(f'{out}/piece-{n}.webp', quality=92); made.append(dict(file=f'piece-{n}.webp', box=[int(v) for v in (x0, y0, x1, y1)]))
json.dump(dict(noise=float(noise), pieces=made), open(out + '/pieces.json', 'w'), indent=1); print('noise', noise, 'of 255;', n, 'pieces'); [print(p) for p in made]
