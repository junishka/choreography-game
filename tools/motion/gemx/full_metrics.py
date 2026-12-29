"""Old motion file against new: twist of the chest against the hips, turning, shakiness, and how the two drift apart in facing.
usage: full_metrics.py old.json new.json"""
import sys, json, base64, numpy as np
def load(p):
    m = json.load(open(p)); return np.frombuffer(base64.b64decode(m['data']), '<i2').reshape(m['frameCount'], len(m['joints']), 3) / 1000., m
O, m = load(sys.argv[1]); N, _ = load(sys.argv[2]); J = m['joints']; ix = J.index; FPS = m['fps']
changed = np.abs(O - N).max((1, 2)) > 1e-4; print(f'frames that differ: {changed.sum()} of {len(O)}')
def face(P, a, b): d = P[:, ix(a)] - P[:, ix(b)]; return np.arctan2(d[:, 2], d[:, 0])          # direction of the left-right line, seen from above
wrap = lambda a: (a + np.pi) % (2 * np.pi) - np.pi
print('shot   frames        chest twisted >60 deg from hips    turning of hips (deg)   turning of shoulders    facing gap new-old (deg): median, 5-95 pct   upright share')
for s in m['segments']:
    r = slice(s['start'], s['end']); row = []
    for P in (O, N):
        tw = np.degrees(np.abs(wrap(face(P[r], 'lShoulder', 'rShoulder') - face(P[r], 'lHip', 'rHip')))); up = (P[r, ix('chest'), 1] - P[r, ix('pelvis'), 1]) > .3
        row.append((float((tw[up] > 60).mean() * 100) if up.any() else 0., float(np.degrees(np.unwrap(face(P[r], 'lHip', 'rHip'))[-1] - np.unwrap(face(P[r], 'lHip', 'rHip'))[0])), float(np.degrees(np.unwrap(face(P[r], 'lShoulder', 'rShoulder'))[-1] - np.unwrap(face(P[r], 'lShoulder', 'rShoulder'))[0])), float(up.mean() * 100)))
    gap = np.degrees(wrap(face(N[r], 'lHip', 'rHip') - face(O[r], 'lHip', 'rHip')))
    print(f'{s["start"]:5d}-{s["end"]:<5d}  old {row[0][0]:5.1f}%  new {row[1][0]:5.1f}%        old {row[0][1]:7.0f} new {row[1][1]:7.0f}    old {row[0][2]:7.0f} new {row[1][2]:7.0f}      {np.median(gap):6.1f}   {np.percentile(gap, 5):6.1f} to {np.percentile(gap, 95):6.1f}        {row[1][3]:4.0f}%')
acc = lambda P, names: float(np.mean([np.linalg.norm(np.diff(P[changed][:, ix(n)], 2, axis=0), axis=1).mean() for n in names]) * FPS * FPS)
print('shakiness (mean acceleration, m/s2; cuts included in both): wrists old %.1f new %.1f | ankles old %.1f new %.1f | head old %.1f new %.1f' % (acc(O, ['lWrist', 'rWrist']), acc(N, ['lWrist', 'rWrist']), acc(O, ['lAnkle', 'rAnkle']), acc(N, ['lAnkle', 'rAnkle']), acc(O, ['head']), acc(N, ['head'])))
for name, a, b in (('wrist inside the trunk (<6 cm from the spine line)', 'Wrist', None),):
    for P, lab in ((O, 'old'), (N, 'new')):
        p0, p1 = P[:, ix('pelvis')], P[:, ix('chest')]; u = p1 - p0; out = []
        for s_ in 'lr':
            w = P[:, ix(s_ + 'Wrist')] - p0; t = np.clip((w * u).sum(1) / (u * u).sum(1), 0, 1); out.append(float((np.linalg.norm(w - t[:, None] * u, axis=1) < .06)[changed].mean() * 100))
        print(f'{name}: {lab} left {out[0]:.1f}% right {out[1]:.1f}%')
# a planted foot should stay put: speed along the floor of whichever foot is lower, while it is down (toe or heel within 2.5 cm of the floor) and it was the lower one in the frame before too
for P, lab in ((O, 'old'), (N, 'new')):
    low = {s_: np.minimum(P[:, ix(s_ + 'Heel'), 1] - .015, P[:, ix(s_ + 'Toe'), 1] - .01) for s_ in 'lr'}; sup_l = low['l'] < low['r']; sp = []
    for s_, is_sup in (('l', sup_l), ('r', ~sup_l)):
        pt = np.where((P[:, ix(s_ + 'Toe'), 1] < P[:, ix(s_ + 'Heel'), 1])[:, None], P[:, ix(s_ + 'Toe')], P[:, ix(s_ + 'Heel')])[:, [0, 2]]; v = np.linalg.norm(np.diff(pt, axis=0), axis=1) * FPS
        ok = is_sup[1:] & is_sup[:-1] & (low[s_][1:] < .025) & (low[s_][:-1] < .025) & changed[1:] & changed[:-1]; sp.append(v[ok])
    sp = np.concatenate(sp); print(f'planted-foot sliding, {lab}: median {np.median(sp) * 100:.1f} cm/s, 90th pct {np.percentile(sp, 90) * 100:.1f} cm/s, over {len(sp)} frames')
