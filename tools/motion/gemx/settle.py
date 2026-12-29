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

# A camera cut she walks through. Each shot is tracked by itself, so at a cut the two halves do not meet: her place on the floor jumps, and so does how
# she stands. Where a passage of the game is danced across a cut, the halves are joined here: (frame the shot starts at, frames before the cut that
# give way, frames after it that do). The whole shot is moved across the floor so that her pelvis carries on where it was going. Each shot keeps the
# leg she is standing on as it was tracked, foot planted. What is left of the difference is taken up where it does not show: by a foot while it is in
# the air, and by her hips, trunk, head and arms over the frames named.
#   43.4 s (1302): she is walking across the stage in a wide shot, and the cut to the close one falls as her left foot comes down. The wide shot has her
#           hips turned 23 degrees to the audience and her stride 15 cm longer; the close one has her square on, and is the one to believe. The shot
#           is moved 16 cm back and 9 cm towards the audience. Frames 1260 to 1296, which the walking game takes her walk from, are not touched: the
#           first frame that gives way is 1297. The wide shot has the knee of the leg she stands on bent 5 cm the wrong way, backwards; the close one
#           has it forwards. So that leg is straight at the cut, and her body rises 6 mm to let it be.
ACROSS = [(1302, 5, 12)]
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

def across(Q, m, ix, table=None):
    """Joins the two shots at each cut in ACROSS, in place. Nothing outside the shot that starts at the cut and the few frames before it is touched."""
    ease = lambda x: (lambda x: x * x * (3 - 2 * x))(np.clip(x, 0, 1)); legs = {s + x for s in 'lr' for x in ('Knee', 'Ankle', 'Heel', 'Toe')}; body = [j for n, j in ix.items() if n not in legs]
    norm = lambda v: np.linalg.norm(v, axis=-1, keepdims=True); off = lambda v, u: v - (v * u).sum(-1, keepdims=True) * u   # the part of v that is square to u
    for cut, nb, na in ACROSS if table is None else table:
        end = next(s['end'] for s in m['segments'] if s['start'] == cut); O = Q.copy(); want = O[cut - 1] + (O[cut - 1] - O[cut - 2])   # where each joint would be at the cut, had the first shot gone on
        move = np.round((want[0] - O[cut, 0]) * (1000, 0, 1000)) / 1000; Q[cut:end] += move; S = Q.copy(); lo, hi = cut - nb, cut + na; f = np.arange(lo, hi); before = f < cut; fb, n = before[:, None, None], hi - lo
        still = lambda a, b, q: np.linalg.norm(S[b, ix[q + 'Ankle']] - S[a, ix[q + 'Ankle']]) < .003          # a planted foot: its ankle does not move from one frame to the next
        w = np.broadcast_to(ease((f - lo + 1) / (nb + na + 1))[:, None, None], (n, len(ix), 1)).copy(); role = {}   # the share of the difference the first shot has taken up by each frame
        for q in 'lr':
            js = [ix[q + x] for x in ('Ankle', 'Heel', 'Toe')]; was, now = still(cut - 2, cut - 1, q), still(cut + 1, cut + 2, q); role[q] = was, now
            assert not (was and now), 'a foot planted on both sides of the cut: move the shot by the difference between its two places and it stays there'
            if now: S[cut, js] = S[cut + 1, js]; w[:, js] = np.where(before, ease((f - lo + 1) / (nb + 1)), 1.)[:, None, None]   # it lands at the cut: it is where it will stand, and the first shot's swing bends to come down there
            elif was: w[:, js] = np.where(before, 0., ease((f - cut + 1) / (na + 1)))[:, None, None]                           # it leaves at the cut: planted up to it, and the difference goes while it is in the air
        T = S[lo:hi] + np.where(fb, w, w - 1) * (S[cut] - want); W = T.copy(); R = S[lo:hi]; long = lambda a, b: norm(O[lo:hi, a] - O[lo:hi, b])
        for p, c in CHAIN:                                                                                  # every bone keeps its own length; the legs are done after
            if c not in legs: i, j = ix[p], ix[c]; W[:, j] = W[:, i] + nz(T[:, j] - T[:, i]) * long(j, i)
        def bent(d, th, sh, full): dc = np.clip(d, abs(th - sh) + .02, full); a = (th ** 2 - sh ** 2 + dc ** 2) / (2 * dc); return a, np.sqrt(np.maximum(th ** 2 - a ** 2, 0)), dc   # along the leg to the knee, out to the knee, hip to ankle
        def leg(q):
            jt, jh, ja, jk, jp = (ix[q + x] for x in ('Toe', 'Heel', 'Ankle', 'Knee', 'Hip')); was, now = role[q]; th, sh = long(jk, jp), long(ja, jk); full = (th + sh) * .9995
            stands = np.where(before, was, now)[:, None]; v = T[:, ja] - W[:, jp]; d = norm(v); u = v / d; goal = norm(R[:, ja] - R[:, jp])   # the leg she stands on is as long from hip to ankle as its own shot has it
            if was and not now:                                                                             # the leg she leaves is straight at the cut, and bends again as it swings
                goal = np.where(before[:, None], goal + (full - goal) * ease((f - lo + 1) / nb)[:, None], goal); bend = bent(d, th, sh, full)[1] * ease((f - cut + 1) / 5.)[:, None]
                d = np.where(before[:, None], d, np.maximum(d, np.sqrt(th ** 2 - bend ** 2) + np.sqrt(sh ** 2 - bend ** 2)))
            return jt, jh, ja, jk, jp, th, sh, full, stands, u, d, goal
        gave = 0.
        for it in range(3):                                                                                 # she gives way, a little, so that the leg she stands on can be as its shot has it
            give = np.zeros((n, 3))
            for q in 'lr': jt, jh, ja, jk, jp, th, sh, full, stands, u, d, goal = leg(q); give += np.where(stands, -u * (goal - d), 0.)
            give = G(give, 1.2, axis=0, mode='constant'); W[:, body] += give[:, None]; gave += np.linalg.norm(give, axis=1).max()
        hips = W[:, ix['lHip']] - W[:, ix['rHip']]; ahead = nz(np.stack([-hips[:, 2], 0 * hips[:, 0], hips[:, 0]], 1))   # the way she faces
        for q in 'lr':
            jt, jh, ja, jk, jp, th, sh, full, stands, u, d, goal = leg(q); was, now = role[q]; dc = bent(d, th, sh, full)[2]
            ank = W[:, jp] + u * dc; t = nz(T[:, jt] - T[:, jh]); up = nz(off(T[:, ja] - T[:, jh], t)); heel, toe = ank - t * FA - up * FH, ank + t * (long(jt, jh) - FA) - up * FH
            lift = np.maximum(0, .009 - np.minimum(heel[:, 1], toe[:, 1]))[:, None] * (0, 1, 0); ank, heel, toe = ank + lift, heel + lift, toe + lift   # no foot goes into the boards
            v = ank - W[:, jp]; u = nz(v); a, h, dc = bent(norm(v), th, sh, full); front = nz(off(ahead, u))
            k = off(R[:, jk] - R[:, jp], u); more = np.sqrt(np.maximum(h ** 2 - norm(k) ** 2, 0)) * ~stands     # the knee is to the side of the leg that its own shot has it; if a leg in the air has to bend more than that, the rest is forwards
            if now and not was: late = np.flatnonzero(~before & (norm(k)[:, 0] < .016)); k = np.where((~before & (f < (f[late[0]] if len(late) else hi)))[:, None], front * .001, k)   # the leg that lands: its knee stays in front until its own shot has the leg straight, and does not snap back the frame after
            W[:, jk], W[:, ja], W[:, jh], W[:, jt] = W[:, jp] + u * a + nz(k + front * more) * h, ank, heel, toe
        Q[lo:hi] = W
        step = lambda P, a, b: np.linalg.norm(P[b] - P[a], axis=1).max() * 1000
        print(f'cut at {cut}: largest step of any joint across it {step(O, cut - 1, cut):.0f} mm before, {step(Q, cut - 1, cut):.0f} mm now (the frames either side: {step(Q, cut - 2, cut - 1):.0f}, {step(Q, cut, cut + 1):.0f}); frames {lo} to {hi - 1} gave way, {cut} to {end - 1} moved by {move[0] * 1000:.0f}, {move[2] * 1000:.0f} mm; she gave way by at most {gave * 1000:.0f} mm')
    return Q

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
    across(Q, m, ix)
    out = dict(m); out['data'] = base64.b64encode(np.round(Q * 1000).astype('<i2').tobytes()).decode(); json.dump(out, open(out_path, 'w'), separators=(',', ':'))
    runs = np.split(np.array(floor), np.flatnonzero(np.diff(floor) > 1) + 1); print('first pass in charge (weight on hands or seat), s:', ', '.join(f'{x[0] / m["fps"]:.1f}-{x[-1] / m["fps"]:.1f}' for x in runs if len(x)))
    print(f'wrote {out_path}; mean share of smoothing used {np.mean(amount):.2f}; moved, cm: median {np.median(np.linalg.norm(Q - B, axis=2)) * 100:.2f}, 99th pct {np.percentile(np.linalg.norm(Q - B, axis=2), 99) * 100:.1f}')

if __name__ == '__main__': main()
