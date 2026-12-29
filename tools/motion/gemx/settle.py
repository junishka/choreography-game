"""Takes the tracker's tremble out of to_game.py's file without touching the turns, and puts planted feet back.

usage: settle.py first_pass.json second_pass.json out.json

Bones: every bone's direction is averaged over about a tenth of a second, but only where the second pass shakes more than the
first pass does at that moment, and only by as much. Directions are averaged and brought back to length, so a turn keeps its
speed and a limb keeps its length; a hit both passes agree on is left alone.
Floor work: the tracker does not know where the floor is. Where the first pass has her weight on a hand or on her seat and the
second pass leaves that hand or seat in the air, she is brought back to the first pass, a third of a second in and out.
Feet: a foot that is on the floor in the first pass, and for the two frames either side, takes the first pass's exact place;
the knee bends to reach in the second pass's plane, and the body gives way if the leg cannot. A foot that is in the air there is kept clear of the boards. The frames with no footage are not touched.
"""
import sys, json, base64
import numpy as np
from scipy.ndimage import gaussian_filter1d as G, maximum_filter1d, minimum_filter1d
from to_game import nz, twobone, FA, FH

SMOOTH, WINDOW, PASSES, HOLD, EASE = 1.7, 3.0, 4, 9, 2.2          # frames, frames, times over; a planted foot: frames held, frames to let go
CHAIN = [('pelvis', 'spine'), ('spine', 'chest'), ('chest', 'neck'), ('neck', 'head'), ('head', 'nose')] + [b for s in 'lr' for b in (
    ('chest', s + 'Shoulder'), (s + 'Shoulder', s + 'Elbow'), (s + 'Elbow', s + 'Wrist'), (s + 'Wrist', s + 'Hand'), (s + 'Hand', s + 'Index'), (s + 'Hand', s + 'Pinky'), (s + 'Wrist', s + 'Thumb'),
    ('head', s + 'Ear'), ('pelvis', s + 'Hip'), (s + 'Hip', s + 'Knee'), (s + 'Knee', s + 'Ankle'), (s + 'Heel', s + 'Toe'))]
g = lambda a, s: G(a, s, axis=0, mode='nearest')
def rough(d): e = ((d - g(d, SMOOTH)) ** 2).sum(-1); return np.sqrt(g(e, WINDOW)) + 1e-6

def floats(a, b, ix):
    """0 to 1 for every frame: how far to go back to the first pass because the second one hovers."""
    low = lambda P, q: np.minimum.reduce([P[:, ix[q + n], 1] for n in ('Wrist', 'Hand', 'Index', 'Pinky')]); need = np.zeros(len(a))
    for q in 'lr': need = np.maximum(need, (low(a, q) < .05) * np.clip((low(b, q) - .05) / .05, 0, 1))
    need = np.maximum(need, (a[:, ix['pelvis'], 1] < .24) * np.clip((b[:, ix['pelvis'], 1] - a[:, ix['pelvis'], 1] - .03) / .04, 0, 1))
    return np.clip(G(minimum_filter1d(maximum_filter1d(need, 31, mode='nearest'), 19, mode='nearest'), 2.5, mode='nearest'), 0, 1)

# Two hand-backs are put by hand, because where the rule above puts them shows (design/gemini-review/motion-joins.md, J05 and J15).
# (from, to): the first pass is whole up to frame `from`, the second pass from frame `to` on, eased between.
#   37.2 s: in the third of a second the rule hands back across, the first pass's hips stand still and then turn 130 degrees in seven frames, while the
#           second pass's turn steadily. Handed back five frames sooner, as her hands leave the floor, so that the turn is the second pass's. The first
#           pass's head goes round the other way from frame 1103 on (its ears turn against her body), so the head alone is handed back before that.
#   123.0 s: she sits still, and the passes differ by 20 cm in where her crossed foot is, so the foot slid across the floor in a third of a second.
#           The legs alone are handed back later, once the second pass has stopped sinking to the floor, and over three seconds. The rest of her is
#           handed back where the rule says: the two passes time the gesture of her arms differently, and a slow hand-back would mix the two.
#           It ends before frame 3810, where the walking game takes her sitting pose from.
BY_HAND = [(1105, 1115)]                                         # all of her
HEAD = [(1099, 1105)]                                            # the head alone: neck to head, and head to nose and ears
LEGS = [(3706, 3796)]                                            # the legs alone: thighs, shins and feet, and where the feet are
def by_hand(fl, start, table=None):
    fl = fl.copy()
    for f0, f1 in BY_HAND if table is None else table:
        i0, i1 = f0 - start, f1 - start
        if not 0 <= i0 < i1 < len(fl): continue
        lo, hi = i0, i1                                         # the rule's own hand-back, which this one replaces: from where it leaves 1 to where it reaches 0
        while lo > 0 and fl[lo] < .999: lo -= 1
        while hi < len(fl) - 1 and fl[hi] > .001: hi += 1
        assert fl[lo] >= .999 and fl[hi] <= .001 and i0 - lo <= 40 and hi - i1 <= 40, f"the rule hands nothing back near frames {f0} to {f1}"
        x = (np.arange(i0, i1 + 1) - i0) / (i1 - i0); fl[lo:i0] = 1; fl[i0:i1 + 1] = 1 - x * x * (3 - 2 * x); fl[i1:hi + 1] = 0
    return fl

def main():
    first, second, out_path = sys.argv[1:4]; m = json.load(open(second)); J = m['joints']; ix = {n: i for i, n in enumerate(J)}
    load = lambda p: np.frombuffer(base64.b64decode(json.load(open(p))['data']), '<i2').reshape(m['frameCount'], len(J), 3) / 1000.
    A, B = load(first), load(second); Q = B.copy(); kept = np.abs(A - B).max((1, 2)) < 1e-4; amount = []; floor = []
    for s in m['segments']:
        r = slice(s['start'], s['end']); a, b = A[r], B[r]; n = len(b); W = b.copy(); fl = by_hand(floats(a, b, ix), s['start']); flh, fll = by_hand(fl, s['start'], HEAD)[:, None], by_hand(fl, s['start'], LEGS)[:, None]; fl = fl[:, None]; floor += list(np.flatnonzero(fl[:, 0] > .5) + s['start'])
        def calm(da, db, unit=nz, fl=fl):
            db = unit(db * (1 - fl) + da * fl)
            for _ in range(PASSES): k = np.clip(1 - rough(da) / rough(db), 0, 1)[:, None]; amount.append(k.mean()); db = db + (g(db, SMOOTH) - db) * k
            return db
        W[:, 0] = calm(a[:, 0], b[:, 0], lambda v: v)
        for p, c in CHAIN:
            i, j = ix[p], ix[c]; l = np.linalg.norm(b[:, j] - b[:, i], axis=1, keepdims=True); d = nz(calm(nz(a[:, j] - a[:, i]), nz(b[:, j] - b[:, i]), fl=flh if p in ('neck', 'head') else fll if c[1:] in ('Knee', 'Ankle', 'Toe') else fl))
            if p[1:] == 'Heel': continue
            W[:, j] = W[:, i] + d * l
        down = lambda f: 1 / (1 + np.exp(np.clip((f - .03) / .008, -30, 30))); feet = []
        for q in 'lr':
            jt, jh, ja, jk, jp = (ix[q + x] for x in ('Toe', 'Heel', 'Ankle', 'Knee', 'Hip'))
            k = np.maximum(down(a[:, jt, 1] - .01), down(a[:, jh, 1] - .015)); k = np.clip(g(maximum_filter1d(np.clip((k - .1) / .5, 0, 1), HOLD, mode='nearest'), EASE), 0, 1)[:, None]; k = np.maximum(k, fll)
            tri = lambda P: (lambda t: (t, nz((P[:, ja] - P[:, jh]) - ((P[:, ja] - P[:, jh]) * t).sum(1, keepdims=True) * t)))(nz(P[:, jt] - P[:, jh]))
            (t0, u0), (t1, u1) = tri(b), tri(a); ta, ua = calm(t1, t0, fl=fll), calm(u1, u0, fl=fll); t = nz(nz(ta) * (1 - k) + t1 * k); u = ua * (1 - k) + u1 * k; u = nz(u - (u * t).sum(1, keepdims=True) * t)
            th, sh = np.median(np.linalg.norm(b[:, jk] - b[:, jp], axis=1)), np.median(np.linalg.norm(b[:, ja] - b[:, jk], axis=1)); ht = np.median(np.linalg.norm(b[:, jt] - b[:, jh], axis=1))
            under = lambda ank, t, u: np.minimum((ank - t * FA - u * FH)[:, 1] - .015, (ank + t * (ht - FA) - u * FH)[:, 1] - .01); goal = W[:, ja] + k * (a[:, ja] - W[:, ja])
            goal[:, 1] += np.maximum(0, np.minimum(under(a[:, ja], t1, u1), .05) - under(goal, t, u)) * (1 - k[:, 0])       # a foot the first pass has in the air does not skim the boards
            ax = nz(W[:, ja] - W[:, jp]); pole = W[:, jk] - W[:, jp]; pole = g(pole - (pole * ax).sum(1, keepdims=True) * ax, 2.)                      # a leg that is nearly straight says little about where its knee points: its neighbours in time say more
            feet.append((jt, jh, ja, jk, jp, k, t, u, goal, pole, th, sh, ht))
        for it in range(3):
            short = np.zeros((n, 3)); w = np.zeros((n, 1))
            for jt, jh, ja, jk, jp, k, t, u, goal, pole, th, sh, ht in feet:
                knee, ank = twobone(W[:, jp], goal, th, sh, pole); short += k * (goal - ank); w += k
                if it == 2: W[:, jk], W[:, ja], W[:, jh], W[:, jt] = knee, ank, ank - t * FA - u * FH, ank + t * (ht - FA) - u * FH
            if it < 2: W += g(short / np.maximum(w, 1), 2.)[:, None]
        free = ~kept[r]; e = np.clip(np.minimum.reduce([np.abs(np.arange(n) - i) for i in np.flatnonzero(kept[r])]) / 6., 0, 1) if kept[r].any() else np.ones(n)
        Q[r] = b + (W - b) * (e * free)[:, None, None]
    out = dict(m); out['data'] = base64.b64encode(np.round(Q * 1000).astype('<i2').tobytes()).decode(); json.dump(out, open(out_path, 'w'), separators=(',', ':'))
    runs = np.split(np.array(floor), np.flatnonzero(np.diff(floor) > 1) + 1); print('first pass in charge (weight on hands or seat), s:', ', '.join(f'{x[0] / m["fps"]:.1f}-{x[-1] / m["fps"]:.1f}' for x in runs if len(x)))
    print(f'wrote {out_path}; mean share of smoothing used {np.mean(amount):.2f}; moved, cm: median {np.median(np.linalg.norm(Q - B, axis=2)) * 100:.2f}, 99th pct {np.percentile(np.linalg.norm(Q - B, axis=2), 99) * 100:.1f}')

if __name__ == '__main__': main()
