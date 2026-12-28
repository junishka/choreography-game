"""The whole dance: footage (with the tracker's lines on it) beside the old motion and the new motion, from the front and from above.
usage: full_check.py old.json new.json shots.json <shots dir with shotN.mp4> <results dir with shotN.points.npz> out.mp4 sheet.jpg [first_shot last_shot]"""
import sys, json, base64, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
old_p, new_p, shots_p, clips, res, out, sheet_p = sys.argv[1:8]; only = (int(sys.argv[8]), int(sys.argv[9])) if len(sys.argv) > 9 else (1, 99)
T, PXM, OFFSET = 360, 135, 1.85
def load(p):
    m = json.load(open(p)); return np.frombuffer(base64.b64decode(m['data']), '<i2').reshape(m['frameCount'], len(m['joints']), 3) / 1000., m
O, m = load(old_p); Nw, _ = load(new_p); J = m['joints']; ix = J.index; FPS = m['fps']; segs = m['segments']
L, R, Cn = (255, 112, 84), (84, 160, 255), (240, 240, 240)
BONES = [('pelvis', 'spine', Cn), ('spine', 'chest', Cn), ('chest', 'neck', Cn), ('neck', 'head', Cn), ('head', 'nose', Cn), ('lShoulder', 'rShoulder', Cn), ('lHip', 'rHip', Cn)]
for s, c in (('l', L), ('r', R)): BONES += [(s + a, s + b, c) for a, b in (('Shoulder', 'Elbow'), ('Elbow', 'Wrist'), ('Wrist', 'Hand'), ('Hip', 'Knee'), ('Knee', 'Ankle'), ('Ankle', 'Heel'), ('Heel', 'Toe'))]
BI = [(ix(a), ix(b), c) for a, b, c in BONES]; HEAD = ix('head')
try: font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 17)
except OSError: font = ImageFont.load_default()
def stick(S, view, title):
    im = Image.new('RGB', (T, T), (28, 30, 36)); d = ImageDraw.Draw(im); r = S - S[0]
    if view == 'front': X = lambda q: (T / 2 + q[0] * PXM, T * .56 - q[1] * PXM); key = lambda e: r[e[0], 2] + r[e[1], 2]
    else: X = lambda q: (T / 2 + q[0] * PXM * 1.5, T / 2 + q[2] * PXM * 1.5); key = lambda e: r[e[0], 1] + r[e[1], 1]
    for a, b, c in sorted(BI, key=key): d.line([X(r[a]), X(r[b])], fill=c, width=5)
    h = X(r[HEAD]); d.ellipse([h[0] - 9, h[1] - 9, h[0] + 9, h[1] + 9], outline=Cn, width=3); d.text((8, 6), title, fill=(255, 255, 255), font=font)
    if view == 'top': d.text((8, T - 26), 'audience is at the bottom', fill=(150, 150, 150), font=font)
    return im
NV2 = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 7), (3, 11), (11, 12), (12, 13), (13, 14), (3, 39), (39, 40), (40, 41), (41, 42), (0, 67), (67, 68), (68, 69), (69, 70), (70, 71), (0, 72), (72, 73), (73, 74), (74, 75), (75, 76)]
shots = {int(s['id']): (s['a'], s['b']) for s in json.load(open(shots_p))['shots']}; w = np.hanning(21); w /= w.sum(); sm = lambda v: np.convolve(np.pad(v, 10, mode='edge'), w, mode='valid')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{T * 3}x{T * 2}', '-r', '25', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
rows = []; total = 0
for sid in sorted(shots):
    if not only[0] <= sid <= only[1]: continue
    a, b = shots[sid]; g = np.load(f'{res}/shot{sid}.points.npz'); cam, K, k2 = g['cam'], g['K'], g['kp2d'][..., :2].astype(float); n = len(cam)
    lo, hi = k2.min(1), k2.max(1); cen = (lo + hi) / 2; cen = np.stack([sm(cen[:, 0]), sm(cen[:, 1])], 1); size = sm((hi - lo).max(1) * 1.25 + 60)
    f_mid = int(round((a / 25 + OFFSET) * FPS)) + 2; seg = next(s for s in segs if s['start'] <= min(f_mid, len(O) - 1) < s['end'])
    cap = cv2.VideoCapture(f'{clips}/shot{sid}.mp4'); keep = set(np.linspace(n * .06, n * .94, 6).astype(int)); tiles = []
    for i in range(n):
        ok, bgr = cap.read()
        if not ok: break
        f = int(np.clip(round(((a + i) / 25 + OFFSET) * FPS), seg['start'], min(seg['end'], len(O)) - 1)); rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        cx, cy, sz = cen[i, 0], cen[i, 1], size[i]; x0, y0 = int(cx - sz / 2), int(cy - sz / 2); crop = lambda im: im.crop((x0, y0, x0 + int(sz), y0 + int(sz))).resize((T, T), Image.BILINEAR)
        foot = crop(Image.fromarray(rgb)); ImageDraw.Draw(foot).text((8, 6), f'footage   {f / FPS:6.2f} s   shot {sid}', fill=(255, 255, 255), font=font)
        ov = Image.fromarray((rgb * .5).astype(np.uint8)); d = ImageDraw.Draw(ov); lw = max(2, int(sz / T * 2)); p = cam[i] @ K.T; p = p[:, :2] / p[:, 2:]
        for u, v in NV2: d.line([tuple(p[u]), tuple(p[v])], fill=(255, 200, 60), width=lw)
        ov = crop(ov); ImageDraw.Draw(ov).text((8, 6), "tracker's lines on the footage", fill=(255, 200, 60), font=font)
        sheet = Image.new('RGB', (T * 3, T * 2))
        for j, t in enumerate([foot, stick(O[f], 'front', 'old motion'), stick(Nw[f], 'front', 'new motion'), ov, stick(O[f], 'top', 'old, from above'), stick(Nw[f], 'top', 'new, from above')]): sheet.paste(t, ((j % 3) * T, (j // 3) * T))
        ff.stdin.write(sheet.tobytes()); total += 1
        if i in keep: t = ov.copy(); ImageDraw.Draw(t).rectangle([0, 0, T, 26], fill=(0, 0, 0)); ImageDraw.Draw(t).text((8, 4), f'shot {sid}   {f / FPS:.2f} s', fill=(255, 255, 255), font=font); tiles.append(t.resize((240, 240)))
    rows.append(tiles)
ff.stdin.close(); ff.wait()
big = Image.new('RGB', (240 * 6, 240 * len(rows)))
for r, tiles in enumerate(rows): [big.paste(t, (c * 240, r * 240)) for c, t in enumerate(tiles)]
big.save(sheet_p, quality=85); print('pictures', total, '->', out, 'and', sheet_p)
