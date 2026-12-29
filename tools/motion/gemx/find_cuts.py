"""Sample the recording at the footage's own 25 pictures a second and report the camera cuts, repeats and the picture count.
usage: find_cuts.py recording out.json"""
import sys, json, subprocess, numpy as np
rec, out = sys.argv[1:3]; W, H = 160, 90
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', rec, '-vf', f'setpts=PTS+0.01/TB,fps=25,scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32); n = len(F)
d = np.abs(np.diff(F, axis=0)).mean((1, 2))                      # d[i]: change from picture i to i+1
med = np.median(d); cuts = [int(i) + 1 for i in np.nonzero(d > 12)[0]]
print('pictures', n, '| median change', round(float(med), 3), '| changes over 12 (cuts):', [(c, round(c / 25, 2), round(float(d[c - 1]), 1)) for c in cuts])
rep = np.nonzero(d < 0.06)[0]; print('near-identical neighbours (repeats):', len(rep), 'of', n - 1, '| first few at', [(int(i), round(float(d[i]), 3)) for i in rep[:12]])
print('smallest changes:', np.sort(d)[:10].round(3).tolist())
json.dump({'pictures': n, 'cuts': cuts, 'change': d.round(3).tolist()}, open(out, 'w'))
