"""NVIDIA GEM-X results -> the game's motion file.

usage: to_game.py old_motion.json out_motion.json piece [piece ...]
  piece = points.npz:first_picture      (pictures on the recording's 25-a-second grid; see shots.json)

What it keeps from the old file: the format, the skeleton's bone lengths, where her weight meets the floor, the finger,
pointing and confidence tracks, and every frame no piece covers.
What it takes from the tracker: the direction of every bone, so the pose, the depth of the limbs and the turns.
"""
import sys, json, base64
import numpy as np
from scipy.ndimage import gaussian_filter1d as G, median_filter, maximum_filter1d
from scipy.interpolate import CubicSpline
from scipy.spatial.transform import Rotation

OFFSET, PICS, RAMP = 1.85, 25.0, 10        # motion time = recording time + 1.85 s; pictures a second; frames of cross-fade at a piece's loose end
LS, FA, FH = .23, .045, .055               # the old skeleton: two trunk bones; ankle 4.5 cm ahead of the heel point, 5.5 cm above the sole
nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
med = lambda a, b: float(np.median(np.linalg.norm(a - b, axis=1)))

def twobone(p, q, l1, l2, pole):
    v = q - p; dd = np.linalg.norm(v, axis=-1, keepdims=True); u = v / np.maximum(dd, 1e-6); dc = np.clip(dd, abs(l1 - l2) + .02, (l1 + l2) * .9995)
    a = (l1 ** 2 - l2 ** 2 + dc ** 2) / (2 * dc); h = np.sqrt(np.maximum(l1 ** 2 - a ** 2, 0)); n = nz(pole - (pole * u).sum(-1, keepdims=True) * u)
    return p + a * u + h * n, p + dc * u

KEYS = ['lH', 'rH', 'lS', 'rS', 'lE', 'rE', 'lW', 'rW', 'lK', 'rK', 'lA', 'rA', 'lHe', 'rHe', 'lT', 'rT', 'nose', 'lEar', 'rEar', 'lI', 'lP', 'rI', 'rP']
def tracked(path):
    """The tracker's points, pelvis-centred, as x to the picture's right, y up, z toward the camera: (T, len(KEYS), 3)."""
    g = np.load(path); c = g['cam'] * [1, -1, -1]; l = g['land'] * [1, -1, -1]; N = list(g['names']).index; LN = list(g['land_names']).index
    j = lambda n: c[:, N(n)]; v = lambda n: l[:, LN(n)]
    X = dict(lH=j('LeftLeg'), rH=j('RightLeg'), lS=j('LeftArm'), rS=j('RightArm'), lE=j('LeftForeArm'), rE=j('RightForeArm'), lW=j('LeftHand'), rW=j('RightHand'),
             lK=j('LeftShin'), rK=j('RightShin'), lA=j('LeftFoot'), rA=j('RightFoot'), lHe=v('lHeel'), rHe=v('rHeel'), lT=v('lToe'), rT=v('rToe'),
             nose=v('nose'), lEar=v('lEar'), rEar=v('rEar'), lI=j('LeftHandIndex2'), lP=j('LeftHandPinky2'), rI=j('RightHandIndex2'), rP=j('RightHandPinky2'))
    A = np.stack([X[k] for k in KEYS], 1); return A - (A[:, :1] + A[:, 1:2]) / 2

PAIRS = [('lS', 'lShoulder'), ('rS', 'rShoulder'), ('lE', 'lElbow'), ('rE', 'rElbow'), ('lW', 'lWrist'), ('rW', 'rWrist'), ('lK', 'lKnee'), ('rK', 'rKnee'), ('lA', 'lAnkle'), ('rA', 'rAnkle')]
def camera_to_stage(A, B):
    """The one rotation that best lays the tracker's points A over the old data's B (both (M,3), pelvis-centred)."""
    U, _, Vt = np.linalg.svd(A.T @ B); d = np.sign(np.linalg.det(Vt.T @ U.T)); return Vt.T @ np.diag([1, 1, d]) @ U.T

def build(X, L, pitch=0.):
    """The old pipeline's skeleton (tools/motion/final.py), fed with the new tracker's points. X: dict of (n,3), pelvis at the origin."""
    g = lambda k: X[k]; n = len(g('lH')); Y = {}
    hd = nz(g('lH') - g('rH')); che = (g('lS') + g('rS')) / 2; sd = nz(g('lS') - g('rS')); up = nz(che); lat = nz(hd + sd); fr = nz(np.cross(lat, up))
    ears = (g('lEar') + g('rEar')) / 2
    f = (nz(ears - che) * fr).sum(1); s_ = np.where(f > -.35, 1., -1.); s_ = G(median_filter(s_, 15, mode='nearest'), 3, mode='nearest')
    pole = -fr * s_[:, None] + lat * (1 - np.abs(s_))[:, None] * .6
    d2 = np.clip(np.linalg.norm(che, axis=1) * L['trunk'], .40, .457); sp, che2 = twobone(np.zeros((n, 3)), up * d2[:, None], LS, LS, pole)
    Y['pelvis'] = np.zeros((n, 3)); Y['spine'] = sp; Y['chest'] = che2
    Y['lHip'], Y['rHip'] = hd * L['hw'] / 2, -hd * L['hw'] / 2; Y['lShoulder'], Y['rShoulder'] = che2 + sd * L['sw'] / 2, che2 - sd * L['sw'] / 2
    hh = ears - che + che2; nf = nz(g('nose') - ears); u = nz(g('lEar') - g('rEar')); el = nz(u - (u * nf).sum(1, keepdims=True) * nf)       # her ear line, square to her gaze
    if pitch: nf = nz(nf * np.cos(pitch) + np.cross(nf, el) * np.sin(pitch)); el = nz(el - (el * nf).sum(1, keepdims=True) * nf)
    hu = nz(np.cross(nf, el)); hu = nz(hu + nz(hh - che2) * .6)
    nk = hh - .075 * hu - .02 * nf; nk = che2 + nz(nk - che2) * .14; H = nk + nz(hh - nk) * .09
    Y['neck'], Y['head'], Y['nose'] = nk, H, H + nf * L['hn']; Y['lEar'], Y['rEar'] = H + el * L['ew'] / 2, H - el * L['ew'] / 2
    for q, sg in (('l', 1), ('r', -1)):
        e = Y[q + 'Shoulder'] + nz(g(q + 'E') - g(q + 'S')) * L['up']; w = e + nz(g(q + 'W') - g(q + 'E')) * L['fo']
        a = nz((g(q + 'I') + g(q + 'P')) / 2 - g(q + 'W')); l = g(q + 'I') - g(q + 'P'); l = nz(l - (l * a).sum(1, keepdims=True) * a); nn = np.cross(a, l); h = w + a * L['ha']
        Y[q + 'Elbow'], Y[q + 'Wrist'], Y[q + 'Hand'] = e, w, h
        Y[q + 'Index'], Y[q + 'Pinky'] = h + a * L['iy'] + l * L['ix'], h - a * L['iy'] - l * L['ix']; Y[q + 'Thumb'] = w + a * L['ta'] + l * L['tl'] + nn * L['tn'] * sg
        k = Y[q + 'Hip'] + nz(g(q + 'K') - g(q + 'H')) * L['th']; p = k + nz(g(q + 'A') - g(q + 'K')) * L['sh']
        t = nz(g(q + 'T') - g(q + 'He')); a_ = g(q + 'A') - (g(q + 'He') * .7 + g(q + 'T') * .3); m = nz(a_ - (a_ * t).sum(1, keepdims=True) * t)
        Y[q + 'Knee'], Y[q + 'Ankle'], Y[q + 'Heel'], Y[q + 'Toe'] = k, p, p - t * FA - m * FH, p + t * (L['ht'] - FA) - m * FH
    return Y

def main():
    old_path, out_path, pieces = sys.argv[1], sys.argv[2], [(p.rsplit(':', 1)[0], int(p.rsplit(':', 1)[1])) for p in sys.argv[3:]]
    m = json.load(open(old_path)); J = m['joints']; N = m['frameCount']; FPS = m['fps']; ix = {n: i for i, n in enumerate(J)}
    P = np.frombuffer(base64.b64decode(m['data']), '<i2').reshape(N, len(J), 3) / 1000.; o = lambda n: P[:, ix[n]]
    w = o('lWrist'); a = nz(o('lHand') - w); l = o('lIndex') - o('lPinky'); l = nz(l - (l * a).sum(1, keepdims=True) * a); t = o('lThumb') - w; i_ = o('lIndex') - o('lHand')
    L = dict(hw=med(o('lHip'), o('rHip')), sw=med(o('lShoulder'), o('rShoulder')), up=med(o('lShoulder'), o('lElbow')), fo=med(o('lElbow'), o('lWrist')), ha=med(o('lWrist'), o('lHand')),
             th=med(o('lHip'), o('lKnee')), sh=med(o('lKnee'), o('lAnkle')), ht=med(o('lHeel'), o('lToe')), hn=med(o('head'), o('nose')), ew=med(o('lEar'), o('rEar')),
             iy=float(np.median((i_ * a).sum(1))), ix=float(np.median((i_ * l).sum(1))), ta=float(np.median((t * a).sum(1))), tl=float(np.median((t * l).sum(1))), tn=float(np.median((t * np.cross(a, l)).sum(1))))
    top_share = float((np.linalg.norm(o('chest') - o('pelvis'), axis=1) > .455).mean()); old_gaze = float(np.mean(np.arccos(np.clip((nz(o('nose') - o('head')) * nz(o('head') - o('neck'))).sum(1), -1, 1))))
    segs = m['segments']; seg_of = lambda f: next(s for s in segs if s['start'] <= f < s['end'])
    # 1. every piece: into the stage's axes, onto the motion's frames
    parts = []
    for path, first in pieces:
        A = tracked(path); T = len(A); f_old = np.round(((first + np.arange(T)) / PICS + OFFSET) * FPS).astype(int); has = (f_old >= 0) & (f_old < N); f_old = f_old[has]
        B = np.stack([P[f_old, ix[b]] - P[f_old, ix['pelvis']] for _, b in PAIRS], 1); R = camera_to_stage(A[has][:, [KEYS.index(a) for a, _ in PAIRS]].reshape(-1, 3), B.reshape(-1, 3))
        yaw, pitch, roll = Rotation.from_matrix(R).as_euler('YXZ', degrees=True); A = A @ R.T
        f0 = int(np.ceil((first / PICS + OFFSET) * FPS - 1e-6)); f1 = int(np.floor(((first + T - 1) / PICS + OFFSET) * FPS + 1e-6)); s = seg_of(min(max(f0, 0), N - 1)); f0, f1 = max(f0, s['start']), min(f1, s['end'] - 1)
        if s['start'] - f0 > -3 and f0 - s['start'] < 3: f0 = s['start']           # a piece that is the whole shot fills its segment to the edges
        if s['end'] - 1 - f1 < 3: f1 = s['end'] - 1
        fr = np.arange(f0, f1 + 1); p = np.clip((fr / FPS - OFFSET) * PICS - first, 0, T - 1); X = CubicSpline(np.arange(T), A, axis=0)(p)
        parts.append(dict(frames=fr, X={k: X[:, i] for i, k in enumerate(KEYS)}, seg=s, path=path))
        print(f'{path.split("/")[-1]}: pictures {first}-{first + T - 1} -> frames {f0}-{f1} of segment {s["start"]}-{s["end"]}; camera to stage: yaw {yaw:.1f}, pitch {pitch:.1f}, roll {roll:.1f} deg')
    # 2. one trunk scale and one gaze correction for the whole dance, so shots agree
    che = np.concatenate([np.linalg.norm((q['X']['lS'] + q['X']['rS']) / 2, axis=1) for q in parts]); L['trunk'] = .457 / float(np.quantile(che, 1 - top_share))
    Ys = [build(q['X'], L) for q in parts]; gaze = float(np.mean(np.concatenate([np.arccos(np.clip((nz(Y['nose'] - Y['head']) * nz(Y['head'] - Y['neck'])).sum(1), -1, 1)) for Y in Ys])))
    Ys = [build(q['X'], L, pitch=gaze - old_gaze) for q in parts]
    print(f'trunk scale {L["trunk"]:.3f}; gaze raised by {np.degrees(gaze - old_gaze):.1f} deg to match the old average')
    # 3. stand her where the old data has her
    CONTACT = [('lToe', .01), ('lHeel', .015), ('rToe', .01), ('rHeel', .015), ('lKnee', .05), ('rKnee', .05), ('pelvis', .1)]; air = 0; reach = []
    Q = P.copy(); RAD = np.array([dict(pelvis=.1, spine=.08, chest=.1, neck=.05, head=.1, nose=.01).get(n, dict(Shoulder=.06, Elbow=.035, Wrist=.025, Hand=.012, Hip=.09, Knee=.05, Ankle=.05, Heel=.015, Toe=.01,
                                 Thumb=.012, Index=.012, Pinky=.012, Ear=.05).get(n[1:], .05)) for n in J])
    for q, Y in zip(parts, Ys):
        fr = q['frames']; n = len(fr); rel = np.stack([Y[k] for k in J], 1); old = P[fr]; op = old[:, ix['pelvis']]
        # Whatever bears her weight in the old data (a foot, a knee, her seat) is put back exactly where the old data has it, so a planted
        # foot stays planted. With nothing on the floor (a jump) she follows the old pelvis, carried over from the contacts either side.
        c = np.stack([1 / (1 + np.exp(np.clip((old[:, ix[j], 1] - r - .03) / .008, -30, 30))) for j, r in CONTACT], 1); c = G(c, 1.5, axis=0, mode='nearest'); tot = c.sum(1)
        d = np.stack([(old[:, ix[j]] - op) - rel[:, ix[j]] for j, _ in CONTACT], 1); delta = (c[..., None] * d).sum(1) / np.maximum(tot, 1e-6)[:, None]; on = tot > .5; air += int((~on).sum())
        delta = np.stack([np.interp(np.arange(n), np.flatnonzero(on), delta[on, k]) for k in range(3)], 1) if on.any() else np.zeros((n, 3))
        delta = G(delta, 3., axis=0, mode='nearest')            # the two trackers' leg poses jitter against each other; her path should not
        W = rel + (op + delta)[:, None]
        lift = np.maximum(0, -(W[..., 1] - RAD).min(1)); W[..., 1] += G(maximum_filter1d(lift, 5, mode='nearest'), 1.5, mode='nearest')[:, None]
        # A foot the old data has on the floor takes that foot's exact place and angle, so planted feet stay planted as before; the knee
        # bends to reach, in the new pose's plane. If the leg cannot reach, the whole body gives way instead of the foot.
        CI = {j: i for i, (j, _) in enumerate(CONTACT)}; feet = {}
        def tri(A, jt, jh, ja): t = nz(A[:, jt] - A[:, jh]); a_ = A[:, ja] - A[:, jh]; return t, nz(a_ - (a_ * t).sum(1, keepdims=True) * t)
        for s_ in 'lr':
            jt, jh, ja, jk, jp = (ix[s_ + x] for x in ('Toe', 'Heel', 'Ankle', 'Knee', 'Hip')); k_ = np.clip((np.maximum(c[:, CI[s_ + 'Toe']], c[:, CI[s_ + 'Heel']]) - .1) / .8, 0, 1)[:, None]
            (t0, m0), (t1, m1) = tri(W, jt, jh, ja), tri(old, jt, jh, ja); t = nz(t0 * (1 - k_) + t1 * k_); fu = m0 * (1 - k_) + m1 * k_; fu = nz(fu - (fu * t).sum(1, keepdims=True) * t)
            feet[s_] = (jt, jh, ja, jk, jp, k_, t, fu, W[:, ja] + k_ * (old[:, ja] - W[:, ja]), W[:, jk] - W[:, jp])
        for it in range(3):
            short = np.zeros((n, 3)); wsum = np.zeros((n, 1))
            for s_ in 'lr':
                jt, jh, ja, jk, jp, k_, t, fu, target, pole = feet[s_]; knee, ank = twobone(W[:, jp], target, L['th'], L['sh'], pole); short += k_ * (target - ank); wsum += k_
                if it == 2: W[:, jk], W[:, ja], W[:, jh], W[:, jt] = knee, ank, ank - t * FA - fu * FH, ank + t * (L['ht'] - FA) - fu * FH; reach.append(np.linalg.norm(target - ank, axis=1))
            if it < 2: W += (G(short / np.maximum(wsum, 1), 2., axis=0, mode='nearest'))[:, None]
        k = np.ones(n); s = q['seg']                                                    # fade to the old data where the piece stops short of its segment's edge
        if fr[0] > s['start']: k = np.minimum(k, np.clip((np.arange(n) + 1) / RAMP, 0, 1))
        if fr[-1] < s['end'] - 1: k = np.minimum(k, np.clip((n - np.arange(n)) / RAMP, 0, 1))
        k = (k * k * (3 - 2 * k))[:, None, None]; Q[fr] = P[fr] * (1 - k) + W * k
    covered = np.zeros(N, bool)
    for q in parts: covered[q['frames']] = True
    reach = np.concatenate(reach) * 100; print(f'frames with nothing on the floor: {air}; a planted foot the leg could not reach, cm short: 99th pct {np.percentile(reach, 99):.1f}, max {reach.max():.1f}'); print(f'frames replaced: {covered.sum()} of {N}; kept from the old file: {(~covered).sum()} ({[(int(a[0]), int(a[-1])) for a in np.split(np.flatnonzero(~covered), np.flatnonzero(np.diff(np.flatnonzero(~covered)) > 1) + 1) if len(a)]})')
    # 4. checks, then write
    D = lambda A, a, b: np.linalg.norm(A[:, ix[a]] - A[:, ix[b]], axis=1) * 100; c = covered
    print('bone lengths in the new frames, cm (min-max):', {k: f'{D(Q, a, b)[c].min():.1f}-{D(Q, a, b)[c].max():.1f}' for k, a, b in (('upper arm', 'lShoulder', 'lElbow'), ('forearm', 'lElbow', 'lWrist'), ('thigh', 'lHip', 'lKnee'), ('shin', 'lKnee', 'lAnkle'), ('heel-toe', 'lHeel', 'lToe'), ('neck-head', 'neck', 'head'))})
    print('lowest point per frame, cm above the floor: old pct 1/50/99', (np.percentile((P[c][..., 1] - RAD).min(1), [1, 50, 99]) * 100).round(1), '| new', (np.percentile((Q[c][..., 1] - RAD).min(1), [1, 50, 99]) * 100).round(1))
    step = np.linalg.norm(np.diff(Q[:, ix['pelvis']], axis=0), axis=1) * 100; cuts = [s['start'] for s in segs[1:]]
    print('pelvis step across each camera cut, cm:', [round(float(step[f - 1]), 1) for f in cuts], '| largest step elsewhere:', round(float(np.delete(step, [f - 1 for f in cuts]).max()), 1))
    print('mean distance old to new per joint group, cm:', {k: round(float(np.mean([np.linalg.norm(Q[c][:, ix[j]] - P[c][:, ix[j]], axis=1).mean() for j in js]) * 100), 1) for k, js in (('pelvis', ['pelvis']), ('head', ['head']), ('elbows', ['lElbow', 'rElbow']), ('wrists', ['lWrist', 'rWrist']), ('knees', ['lKnee', 'rKnee']), ('ankles', ['lAnkle', 'rAnkle']))})
    assert np.abs(Q).max() < 32.7, 'a joint is outside what the file can hold'
    out = dict(m); out['data'] = base64.b64encode(np.round(Q * 1000).astype('<i2').tobytes()).decode(); json.dump(out, open(out_path, 'w'), separators=(',', ':'))
    print('wrote', out_path)

if __name__ == '__main__': main()
