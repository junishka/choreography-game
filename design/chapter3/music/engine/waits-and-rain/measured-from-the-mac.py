import json, sys, os, numpy as np
from scipy.signal import butter, sosfiltfilt
SR = 44100
D = os.path.dirname(os.path.abspath(__file__))  # renders of jobs.json go in folders beside this file, one per score: <folder>/<job>.json and .f32
L = lambda d, n: json.load(open(f"{D}/{d}/{n}.json"))
A = lambda d, n: np.fromfile(f"{D}/{d}/{n}.f32", dtype=np.float32).reshape(-1, 2)
def db(x): return 20 * np.log10(max(float(np.sqrt(np.mean(np.square(x)))), 1e-9))
def seg(a, t0, t1): return a[int(t0 * SR):int(t1 * SR)].mean(1)
what = sys.argv[1]; dirs = sys.argv[2:]

if what == 'waits':
    tab = json.load(open(f"{D}/bounds.json"))
    for d in dirs:
        X = L(d, 't_mn'); z = min(n['grid'] for n in X); a0 = A(d, 't_mn'); bad = []; rows = []
        for k, n, c, b, prev in tab:
            a = A(d, k); bh = z + b; r = bh + prev
            u4, u8 = db(seg(a0, bh + .02, bh + .4)), db(seg(a0, bh, bh + .8))
            w4, w8 = db(seg(a, r + .02, r + .4)), db(seg(a, r, r + .8))
            rows.append((n, c, w4 - u4, w8 - u8, w4, u4))
            if w4 - u4 < -6 or w8 - u8 < -6: bad.append(f"{n}{c}: first .4 s {w4:.1f} against {u4:.1f} unwaited ({w4-u4:+.1f}), first .8 s {w8-u8:+.1f}")
        d4 = [r[2] for r in rows]; d8 = [r[3] for r in rows]
        print(f"[{d}] first note at {z:.3f}; {len(rows)} returns; first .4 s: worst {min(d4):+.1f} dB, median {np.median(d4):+.1f}, most {max(d4):+.1f}; first .8 s: worst {min(d8):+.1f}, most {max(d8):+.1f}")
        print("   more than 6 dB under the unwaited music:", len(bad)); [print("    ", x) for x in bad]
        print("   more than 3 dB over:", [f"{r[0]}{r[1]} {r[2]:+.1f}/{r[3]:+.1f}" for r in rows if r[2] > 3 or r[3] > 3])

if what == 'rain':
    sos = butter(6, [6000, 10000], 'bandpass', fs=SR, output='sos')
    def band(d, n): return sosfiltfilt(sos, A(d, n).mean(1))
    def win(x, t0, t1, w=.1): return np.array([db(x[int(t * SR):int((t + w) * SR)]) for t in np.arange(t0, t1 - w + 1e-9, w)])
    for d in dirs:
        st = np.median(win(band(d, 'rn_steady'), 8, 20)); mu = win(band(d, 'rn_music_only'), 1, 7).max()
        print(f"[{d}] rain alone in 6 to 10 kHz: {st:.1f} dB steady (spread {win(band(d,'rn_steady'),8,20).std():.2f}); the music alone in that band at most {mu:.1f} dB")
        for n, t0, t1, note in [('rn_leave', 7.5, 25, 'in at 8, out at 16, asked again at 16.7'), ('rn_again', 7.5, 29, 'in at 8, begun again at 14, out at 20'), ('rn_same', 9, 19, 'asked for again at 10 while playing'), ('rn_off', 7.5, 15.9, 'in at 8 (before the off at 16)')]:
            w = win(band(d, n), t0, t1) - st; i, j = int(w.argmin()), int(w.argmax())
            print(f"   {n} ({note}): lowest {w.min():+.1f} dB at {t0 + i * .1:.1f} s, highest {w.max():+.1f} dB at {t0 + j * .1:.1f} s; windows more than 2 dB under: {int((w < -2).sum())}")
        w = win(band(d, 'rn_off'), 16, 20) - st; print("   rn_off after the off at 16:", ' '.join(f"{x:+.0f}" for x in w[:14]))

if what == 'same':
    b, n = dirs; names = sorted(f[:-5] for f in os.listdir(f"{D}/{b}") if f.endswith('.json') and os.path.exists(f"{D}/{n}/{f}"))
    diff = []; ok = 0
    for k in names:
        jb, jn = L(b, k), L(n, k); a, c = A(b, k), A(n, k)
        same = jb == jn; m = min(len(a), len(c)); dmax = float(np.abs(a[:m] - c[:m]).max()) if m else 0
        if same and len(a) == len(c) and dmax < 1e-4: ok += 1
        else: diff.append((k, same, len(jb), len(jn), dmax))
    print(f"{len(names)} cases in both; identical notes and sound within 1e-4: {ok}"); print("differ:")
    for x in diff: print("   %s notes same %s (%d, %d) sound diff %.2g" % x)
