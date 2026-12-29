"""Play a walk cycle the way the walking game plays it (play/src/body.js, 'berit-walk') and measure the jolt at the loop point.
usage: walk_seam.py motion.json first last [n_lo n_hi]   ranks every cycle with start in first..last
       walk_seam.py motion.json start:n [start:n ...]     measures the named cycles"""
import sys, json, base64, numpy as np
m = json.load(open(sys.argv[1])); J = m['joints']; ix = J.index; F = m['frameCount']; BL = 6
D = np.frombuffer(base64.b64decode(m['data']), '<i2').reshape(F, len(J), 3).astype(float)
BODY = [ix(x) for x in ['pelvis', 'chest', 'head', 'lShoulder', 'rShoulder', 'lElbow', 'rElbow', 'lWrist', 'rWrist', 'lKnee', 'rKnee', 'lAnkle', 'rAnkle', 'lToe', 'rToe']]
def game(s, n, ph):
    f = ph * n; t = min(1, max(0, (f - (n - BL)) / BL)); w = t * t * (3 - 2 * t)
    def get(fr):
        i = int(np.floor(fr)); a = D[s + i] + (D[s + i + 1] - D[s + i]) * (fr - i); a[:, 0] -= D[s, 0, 0] + (D[s + n, 0, 0] - D[s, 0, 0]) * fr / n; a[:, 2] -= D[s, 0, 2] + (D[s + n, 0, 2] - D[s, 0, 2]) * fr / n; return a
    return get(f) * (1 - w) + get(f - n) * w if w else get(f)
def measure(s, n, N=64, T=1.07):
    P = np.array([game(s, n, i / N) for i in range(N)])[:, BODY]; a = np.linalg.norm(np.roll(P, -1, 0) - 2 * P + np.roll(P, 1, 0), axis=2) * (N / T) ** 2 / 1000
    seam = np.r_[np.arange(N - N // 6 - 1, N), 0, 1]; rest = np.setdiff1d(np.arange(N), seam); c = {}
    for side in 'lr':
        j = ix(side + 'Toe'); v = np.hypot(D[s + 1:s + n + 1, j, 0] - D[s - 1:s + n - 1, j, 0], D[s + 1:s + n + 1, j, 2] - D[s - 1:s + n - 1, j, 2]) / 2 * m['fps']; c[side] = (v < 520) & (D[s:s + n, j, 1] < 75)
    st = np.hypot(D[s + n, 0, 0] - D[s, 0, 0], D[s + n, 0, 2] - D[s, 0, 2]); hd = np.degrees(np.arctan2(D[s + n, 0, 2] - D[s, 0, 2], D[s + n, 0, 0] - D[s, 0, 0]))
    return dict(s=s, n=n, seam=a[seam].mean(), seamw=a[seam].max(), rest=a[rest].mean(), restw=a[rest].max(), stride=st, head=hd, c=c)
def line(r): return (f"start {r['s']:4d} n {r['n']}: loop point mean {r['seam']:5.1f} worst {r['seamw']:6.1f} m/s2 | rest of cycle mean {r['rest']:5.1f} worst {r['restw']:6.1f} | stride {r['stride']:5.0f} mm, heading {r['head']:+5.1f} deg | "
                 + 'L ' + ''.join('#' if v else '.' for v in r['c']['l']) + '  R ' + ''.join('#' if v else '.' for v in r['c']['r']))
if ':' in sys.argv[2]:
    for a in sys.argv[2:]: s, n = map(int, a.split(':')); print(line(measure(s, n)))
else:
    a, b = int(sys.argv[2]), int(sys.argv[3]); lo, hi = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (30, 40)
    rows = [measure(s, n) for s in range(a, b + 1) for n in range(lo, hi + 1)]; rows.sort(key=lambda r: r['seam'] / r['rest'] + r['seamw'] / r['restw'])
    for r in rows[:8]: print(line(r))
