"""Analyze all joins between first-pass and second-pass (GEM-X) tracking in tree/motion/motion.json.

Uses only Python standard library, numpy, and matplotlib (no external installs).
Writes 15 stick-figure strips (PNG) and a structured JSON summary into out/.
"""
import base64
import json
import math
import os
import tempfile

# Ensure matplotlib writes its cache to a writable temp folder (not ~/.matplotlib)
os.environ.setdefault("MPLCONFIGDIR", os.path.join(tempfile.gettempdir(), "mpl_r2_joins"))

import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D

MOTION_PATH = "tree/motion/motion.json"
SHOTS_PATH = "tree/tools/motion/gemx/shots.json"
OUT_DIR = "out"


def nz(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def js_gauss(a, sig):
    """Exact port of gauss() in tree/src/figure.js (lines 8-9)."""
    r = int(math.ceil(sig * 3))
    n = len(a)
    k = np.arange(-r, r + 1)
    g = np.exp(-(k * k) / (2.0 * sig * sig))
    idx = np.clip(np.arange(n)[:, None] + k[None, :], 0, n - 1)
    return (a[idx] * g[None, :]).sum(axis=1) / g.sum()


def prepare_clip_positions(P_in, segs, J):
    """Exact port of prepareClip() position filtering & CHAIN clamping in tree/src/figure.js (lines 253-271)."""
    Q = P_in.copy().astype(np.float64)
    nj = Q.shape[1]
    # 1. Pelvis de-jitter shifted to all joints; 2. All joints light Gaussian (sigma=0.8)
    for s in segs:
        a, b = s["start"], s["end"]
        for c in range(3):
            v = Q[a:b, 0, c].copy()
            e = js_gauss(v, 1.2 if c == 1 else 2.0)
            Q[a:b, :, c] += (e - v)[:, None]
        for j in range(nj):
            for c in range(3):
                Q[a:b, j, c] = js_gauss(Q[a:b, j, c], 0.8)
    # 3. Adaptive smoothing (sigma=2.2, threshold 0.014m, w smoothed by 1.5, 0.9 blend)
    for s in segs:
        a, b = s["start"], s["end"]
        for j in range(nj):
            v = Q[a:b, j].copy()
            e = np.stack([js_gauss(v[:, c], 2.2) for c in range(3)], axis=1)
            d = np.linalg.norm(e - v, axis=1) / 0.014
            w = js_gauss(1.0 / (1.0 + d ** 4), 1.5)
            Q[a:b, j] = v + (e - v) * (w * 0.9)[:, None]
    # 4. Short-bone angular smoothing
    short_bones = [
        ("lWrist", "lHand", 2.5), ("rWrist", "rHand", 2.5),
        ("head", "nose", 2.0),
        ("lAnkle", "lHeel", 1.2), ("rAnkle", "rHeel", 1.2),
        ("lAnkle", "lToe", 1.2), ("rAnkle", "rToe", 1.2),
    ]
    for pa, pb, sig in short_bones:
        ia, ib = J[pa], J[pb]
        for s in segs:
            a, b = s["start"], s["end"]
            d = Q[a:b, ib] - Q[a:b, ia]
            e = np.stack([js_gauss(d[:, c], sig) for c in range(3)], axis=1)
            dn = np.linalg.norm(d, axis=1, keepdims=True)
            en = np.linalg.norm(e, axis=1, keepdims=True)
            en = np.where(en == 0, 1.0, en)
            Q[a:b, ib] = Q[a:b, ia] + e * (dn / en)
    # 5. CHAIN bone-length clamping at integer frames (where Catmull-Rom == Q[f])
    chain = [
        ("chest", "lShoulder"), ("chest", "rShoulder"),
        ("pelvis", "lHip"), ("pelvis", "rHip"),
        ("neck", "head"), ("head", "nose"),
    ]
    for side in "lr":
        for x, y in [("Shoulder", "Elbow"), ("Elbow", "Wrist"), ("Wrist", "Hand"), ("Hip", "Knee"), ("Knee", "Ankle")]:
            chain.append((side + x, side + y))
    chain_med = []
    for pa, pb in chain:
        ia, ib = J[pa], J[pb]
        ls = np.sort(np.linalg.norm(Q[::5, ib] - Q[::5, ia], axis=1))
        chain_med.append((ia, ib, float(ls[len(ls) >> 1])))
    Q_out = Q.copy()
    for ia, ib, L in chain_med:
        d = Q_out[:, ib] - Q_out[:, ia]
        dn = np.linalg.norm(d, axis=1, keepdims=True)
        dn = np.where(dn == 0, 1.0, dn)
        Q_out[:, ib] = Q_out[:, ia] + d * (L / dn)
    return Q_out


def compute_kinematics(P, segs, fps):
    """Per-segment finite differences (never crossing camera cuts)."""
    N, nj, _ = P.shape
    V = np.full((N, nj), np.nan)
    A = np.full((N, nj), np.nan)
    Jk = np.full((N, nj), np.nan)
    pel_v_xz = np.full(N, np.nan)
    pel_a_xz = np.full(N, np.nan)
    pel_v_y = np.full(N, np.nan)
    pel_a_y = np.full(N, np.nan)
    for s in segs:
        a, b = s["start"], s["end"]
        segP = P[a:b]
        V[a + 1:b] = np.linalg.norm(np.diff(segP, axis=0), axis=2) * fps
        A[a + 1:b - 1] = np.linalg.norm(np.diff(segP, 2, axis=0), axis=2) * (fps ** 2)
        Jk[a + 2:b - 1] = np.linalg.norm(np.diff(segP, 3, axis=0), axis=2) * (fps ** 3)
        pxz = segP[:, 0, [0, 2]]
        pel_v_xz[a + 1:b] = np.linalg.norm(np.diff(pxz, axis=0), axis=1) * fps
        pel_a_xz[a + 1:b - 1] = np.linalg.norm(np.diff(pxz, 2, axis=0), axis=1) * (fps ** 2)
        py = segP[:, 0, 1]
        pel_v_y[a + 1:b] = np.abs(np.diff(py)) * fps
        pel_a_y[a + 1:b - 1] = np.abs(np.diff(py, 2)) * (fps ** 2)
    return V, A, Jk, pel_v_xz, pel_a_xz, pel_v_y, pel_a_y


def compute_rigidity_residuals(P, J):
    """Rigidity residuals that vanish (~<=1.7mm / ~<=1.5) in pure 1st pass and spike during blends/2nd-pass calm()."""
    N = P.shape[0]
    el = nz(P[:, J["lEar"]] - P[:, J["rEar"]])
    nf = nz(P[:, J["nose"]] - P[:, J["head"]])
    ear_err = np.abs((el * nf).sum(1)) * 100.0  # 100 * |cos(angle)|, 0 = exact 90 deg

    hand_err = np.zeros(N)
    for q, sg in (("l", 1.0), ("r", -1.0)):
        w = P[:, J[q + "Wrist"]]
        h = P[:, J[q + "Hand"]]
        a = nz(h - w)
        l = P[:, J[q + "Index"]] - P[:, J[q + "Pinky"]]
        l = nz(l - (l * a).sum(1, keepdims=True) * a)
        n = np.cross(a, l)
        t = P[:, J[q + "Thumb"]] - w
        i_ = P[:, J[q + "Index"]] - h
        e = np.maximum.reduce([
            np.abs((t * a).sum(1) * 1000.0 - 42.0),
            np.abs((t * l).sum(1) * 1000.0 - 45.0),
            np.abs((t * n).sum(1) * 1000.0 - 16.0 * sg),
            np.abs((i_ * a).sum(1) * 1000.0 - 4.0),
            np.abs((i_ * l).sum(1) * 1000.0 - 30.0),
        ])
        hand_err = np.maximum(hand_err, e)
    return hand_err, ear_err


def compute_foot_slide(P, segs, J, fps, y_thresh=0.03):
    """Horizontal speed (m/s) of any foot point (Toe or Heel) while that foot is near the floor (< y_thresh m)."""
    N = P.shape[0]
    slide = np.full(N, np.nan)
    slide_side = [""] * N
    for s in segs:
        a, b = s["start"], s["end"]
        for f in range(a + 1, b):
            best = 0.0
            who = ""
            for q in "lr":
                ty0, hy0 = P[f - 1, J[q + "Toe"], 1], P[f - 1, J[q + "Heel"], 1]
                ty1, hy1 = P[f, J[q + "Toe"], 1], P[f, J[q + "Heel"], 1]
                if min(ty0, hy0) < y_thresh and min(ty1, hy1) < y_thresh:
                    jn = q + ("Toe" if ty1 <= hy1 else "Heel")
                    v = math.hypot(P[f, J[jn], 0] - P[f - 1, J[jn], 0], P[f, J[jn], 2] - P[f - 1, J[jn], 2]) * fps
                    if v > best:
                        best = v
                        who = jn
            slide[f] = best
            slide_side[f] = who
    return slide, slide_side


def duration_at_peak(series, peak_idx, thresh, lo_lim, hi_lim):
    """Count contiguous frames containing peak_idx where series > thresh."""
    if np.isnan(series[peak_idx]) or series[peak_idx] <= thresh:
        return 0, peak_idx, peak_idx
    lo = peak_idx
    hi = peak_idx
    while lo > lo_lim and not np.isnan(series[lo - 1]) and series[lo - 1] > thresh:
        lo -= 1
    while hi < hi_lim - 1 and not np.isnan(series[hi + 1]) and series[hi + 1] > thresh:
        hi += 1
    return hi - lo + 1, lo, hi


def classify_pop_vs_slide(series, peak_idx, med_val, lo_lim, hi_lim):
    """Classify excess at peak_idx as pop (1-2 frames) vs slide (builds over >=3 frames)."""
    val = series[peak_idx]
    thresh2 = max(2.0 * med_val, 0.5 * val)  # >2x median AND >50% of peak (FWHM-like)
    fwhm_len, _, _ = duration_at_peak(series, peak_idx, 0.5 * val, lo_lim, hi_lim)
    run2x_len, r2a, r2b = duration_at_peak(series, peak_idx, max(2.0 * med_val, 1e-6), lo_lim, hi_lim)
    nbr_vals = []
    if peak_idx > lo_lim and not np.isnan(series[peak_idx - 1]):
        nbr_vals.append(series[peak_idx - 1])
    if peak_idx < hi_lim - 1 and not np.isnan(series[peak_idx + 1]):
        nbr_vals.append(series[peak_idx + 1])
    sharp = val / max(max(nbr_vals), 1e-6) if nbr_vals else 1.0
    if fwhm_len <= 2 and (run2x_len <= 2 or sharp >= 1.8):
        kind = "pop"
    elif fwhm_len <= 2 and run2x_len <= 3:
        kind = "brief pop/kink"
    else:
        kind = "slide"
    return {
        "kind": kind,
        "fwhm_frames": int(fwhm_len),
        "run2x_frames": int(run2x_len),
        "run2x_range": [int(r2a), int(r2b)],
        "sharpness": round(float(sharp), 2),
    }


def draw_join_strip(P, J, fps, join_info, fl_est, out_path):
    """Render 2x7 stick-figure strip (Front + Side) for offsets -6, -3, -1, 0, +1, +3, +6."""
    f0 = join_info["frame"]
    jid = join_info["id"]
    offsets = [-6, -3, -1, 0, +1, +3, +6]
    frames = [f0 + d for d in offsets]

    # Colors: 2nd pass = blue, blend = purple, 1st pass = orange
    # Left limbs use a slightly lighter/distinct shade + dashed line to distinguish L vs R
    def state_style(f):
        w = fl_est[f]
        if w >= 0.95:
            return ("1st pass", "#D95F02", "#F4A582", "#FFF4EB")
        elif w <= 0.05:
            return ("2nd pass", "#1F77B4", "#74ADD1", "#EEF6FC")
        else:
            pct = int(round(w * 100))
            return (f"Blend ({pct}% 1st)", "#7B3294", "#C2A5CF", "#F6EFF9")

    # Skeleton bone lists: trunk/head, right, left
    TRUNK = [
        ("pelvis", "spine"), ("spine", "chest"), ("chest", "neck"), ("neck", "head"),
        ("lHip", "rHip"), ("lShoulder", "rShoulder"),
    ]
    RIGHT = [
        ("rShoulder", "rElbow"), ("rElbow", "rWrist"), ("rWrist", "rHand"),
        ("rHip", "rKnee"), ("rKnee", "rAnkle"), ("rAnkle", "rHeel"), ("rHeel", "rToe"),
    ]
    LEFT = [
        ("lShoulder", "lElbow"), ("lElbow", "lWrist"), ("lWrist", "lHand"),
        ("lHip", "lKnee"), ("lKnee", "lAnkle"), ("lAnkle", "lHeel"), ("lHeel", "lToe"),
    ]

    # Consistent world bounding box across all 7 frames so translation & height changes are directly visible!
    sub = P[frames, :24, :]  # primary 24 joints
    x_min, x_max = float(sub[:, :, 0].min()), float(sub[:, :, 0].max())
    z_min, z_max = float(sub[:, :, 2].min()), float(sub[:, :, 2].max())
    y_max = float(sub[:, :, 1].max())

    x_mid = 0.5 * (x_min + x_max)
    z_mid = 0.5 * (z_min + z_max)
    y_lo = -0.10
    y_hi = max(1.85, y_max + 0.18)
    span_y = y_hi - y_lo
    span_x = max(span_y * 0.85, (x_max - x_min) + 0.36)
    span_z = max(span_y * 0.85, (z_max - z_min) + 0.36)
    half_h = 0.5 * max(span_x, span_z)

    fig, axes = plt.subplots(2, 7, figsize=(15.4, 5.2), dpi=130)
    fig.patch.set_facecolor("white")

    for col, (off, f) in enumerate(zip(offsets, frames)):
        label, c_main, c_left, bg = state_style(f)
        pts = P[f]

        for row, view in enumerate(("front", "side")):
            ax = axes[row, col]
            ax.set_facecolor(bg)
            # Fixed floor line & fixed reference vertical line (mid-position across the 7 frames)
            ax.axhline(0.0, color="#444444", linewidth=1.2, zorder=1)
            ref_h = x_mid if view == "front" else z_mid
            ax.axvline(ref_h, color="#CCCCCC", linewidth=0.7, linestyle=":", zorder=1)

            def proj(jn):
                p = pts[J[jn]]
                return (p[0], p[1]) if view == "front" else (p[2], p[1])

            # Draw left limbs first (dashed, lighter tint), then trunk, then right limbs (solid, main color)
            for a, b in LEFT:
                p0, p1 = proj(a), proj(b)
                ax.plot([p0[0], p1[0]], [p0[1], p1[1]], color=c_left, lw=2.0, ls="--", solid_capstyle="round", zorder=2)
            for a, b in TRUNK:
                p0, p1 = proj(a), proj(b)
                ax.plot([p0[0], p1[0]], [p0[1], p1[1]], color=c_main, lw=2.4, solid_capstyle="round", zorder=3)
            for a, b in RIGHT:
                p0, p1 = proj(a), proj(b)
                ax.plot([p0[0], p1[0]], [p0[1], p1[1]], color=c_main, lw=2.2, solid_capstyle="round", zorder=4)

            # Head marker + nose gaze line
            hp, np_ = proj("head"), proj("nose")
            ax.plot([hp[0], np_[0]], [hp[1], np_[1]], color="#111111", lw=1.6, zorder=6)
            ax.scatter([hp[0]], [hp[1]], s=34, facecolors="white", edgecolors=c_main, linewidths=1.6, zorder=5)
            # Highlight pelvis, hands, and toes with small dots
            pp = proj("pelvis")
            ax.scatter([pp[0]], [pp[1]], s=18, color="#111111", zorder=6)
            for jn, col_pt in [("rHand", c_main), ("rToe", c_main), ("lHand", c_left), ("lToe", c_left)]:
                q = proj(jn)
                ax.scatter([q[0]], [q[1]], s=14, color=col_pt, zorder=5)

            ax.set_xlim(ref_h - half_h, ref_h + half_h)
            ax.set_ylim(y_lo, y_hi)
            ax.set_aspect("equal", adjustable="box")
            ax.set_xticks([])
            if col == 0:
                ax.set_ylabel("Front (x, y)\n[m]" if view == "front" else "Side (z, y)\n[m]", fontsize=8.5, fontweight="bold")
                ax.tick_params(axis="y", labelsize=7)
                ax.set_yticks([0.0, 0.5, 1.0, 1.5])
            else:
                ax.set_yticks([])

            # Frame outline emphasis at offset 0
            for spine in ax.spines.values():
                if off == 0:
                    spine.set_edgecolor("#222222")
                    spine.set_linewidth(1.8)
                else:
                    spine.set_edgecolor("#BBBBBB")
                    spine.set_linewidth(0.8)

            if row == 0:
                ax.set_title(f"{off:+d}  (f{f}, {f / fps:.2f}s)\n{label}", fontsize=7.8,
                             fontweight=("bold" if off == 0 else "normal"), pad=3)

    title_str = (
        f"{jid}: f{f0} ({f0 / fps:.2f} s) — {join_info['direction']}  [{join_info['desc']}]  |  "
        f"Fixed world window (floor y=0, dotted line = strip midpoint x/z)"
    )
    fig.suptitle(title_str, fontsize=10.5, fontweight="bold", y=0.985)

    handles = [
        Line2D([0], [0], color="#1F77B4", lw=2.4, label="2nd pass (GEM-X) — solid: trunk/R"),
        Line2D([0], [0], color="#7B3294", lw=2.4, label="Blend zone"),
        Line2D([0], [0], color="#D95F02", lw=2.4, label="1st pass — solid: trunk/R"),
        Line2D([0], [0], color="#555555", lw=1.8, ls="--", label="Left limbs (dashed/lighter)"),
        Line2D([0], [0], color="#111111", lw=1.6, label="Nose/gaze tick & pelvis dot"),
    ]
    fig.legend(handles=handles, loc="lower center", ncol=5, frameon=False, fontsize=8.0, bbox_to_anchor=(0.5, 0.005))
    fig.subplots_adjust(left=0.055, right=0.992, top=0.855, bottom=0.085, wspace=0.06, hspace=0.08)
    fig.savefig(out_path, dpi=130)
    plt.close(fig)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    m = json.load(open(MOTION_PATH))
    names = m["joints"]
    J = {n: i for i, n in enumerate(names)}
    N, fps = m["frameCount"], m["fps"]
    segs = m["segments"]
    cuts = [s["start"] for s in segs[1:]]

    P = np.frombuffer(base64.b64decode(m["data"]), "<i2").reshape(N, len(names), 3) / 1000.0
    P_fig = prepare_clip_positions(P, segs, J)

    V, A, Jk, pel_v_xz, pel_a_xz, pel_v_y, pel_a_y = compute_kinematics(P, segs, fps)
    Vf, Af, Jkf, pel_vf_xz, pel_af_xz, _, _ = compute_kinematics(P_fig, segs, fps)
    hand_err, ear_err = compute_rigidity_residuals(P, J)
    fslide, fslide_who = compute_foot_slide(P, segs, J, fps, y_thresh=0.03)
    fslide_fig, _ = compute_foot_slide(P_fig, segs, J, fps, y_thresh=0.03)

    # Limb lengths (mm)
    LIMBS = {
        "lUpperArm": ("lShoulder", "lElbow"),
        "rUpperArm": ("rShoulder", "rElbow"),
        "lForearm": ("lElbow", "lWrist"),
        "rForearm": ("rElbow", "rWrist"),
        "lThigh": ("lHip", "lKnee"),
        "rThigh": ("rHip", "rKnee"),
        "lShin": ("lKnee", "lAnkle"),
        "rShin": ("rKnee", "rAnkle"),
        "lowerSpine": ("pelvis", "spine"),
        "upperSpine": ("spine", "chest"),
        "trunkChord": ("pelvis", "chest"),
        "lWristHand": ("lWrist", "lHand"),
        "chestNeck": ("chest", "neck"),
    }
    L_raw = {k: np.linalg.norm(P[:, J[b]] - P[:, J[a]], axis=1) * 1000.0 for k, (a, b) in LIMBS.items()}
    L_fig = {k: np.linalg.norm(P_fig[:, J[b]] - P_fig[:, J[a]], axis=1) * 1000.0 for k, (a, b) in LIMBS.items()}

    # Floor heights (cm)
    low_foot_y = np.minimum.reduce([P[:, J[n], 1] for n in ("lHeel", "lToe", "rHeel", "rToe")]) * 100.0
    low_lhand_y = np.minimum.reduce([P[:, J["l" + n], 1] for n in ("Wrist", "Hand", "Index", "Pinky")]) * 100.0
    low_rhand_y = np.minimum.reduce([P[:, J["r" + n], 1] for n in ("Wrist", "Hand", "Index", "Pinky")]) * 100.0

    # Angular step per frame (deg/frame) for head gaze, ear line, shoulders, hips
    def ang_step(vec):
        u = nz(vec)
        out = np.full(N, np.nan)
        for s in segs:
            a, b = s["start"], s["end"]
            out[a + 1:b] = np.degrees(np.arccos(np.clip((u[a + 1:b] * u[a:b - 1]).sum(1), -1.0, 1.0)))
        return out

    ang_head = ang_step(P[:, J["nose"]] - P[:, J["head"]])
    ang_ear = ang_step(P[:, J["lEar"]] - P[:, J["rEar"]])
    ang_sh = ang_step(P[:, J["lShoulder"]] - P[:, J["rShoulder"]])
    ang_hip = ang_step(P[:, J["lHip"]] - P[:, J["rHip"]])

    # Reconstruct estimated fl(f) (share of 1st pass: 1 = 1st pass, 0 = 2nd pass) for coloring strips
    # Exact for J01 (to_game smoothstep k over 88..97); Gaussian sigma=2.5 step model for settle.py floor intervals
    fl_est = np.zeros(N)
    # Footage-start kept frames + to_game RAMP
    fl_est[:88] = 1.0
    for i in range(10):  # frames 88..97
        u = (i + 1) / 10.0
        k = u * u * (3.0 - 2.0 * u)
        fl_est[88 + i] = 1.0 - k
    # Floor-work intervals (inferred from settle.py rule + README.md + motion.json rigidity signatures)
    first_pass_runs = [
        (899, 1059, 0),    # 30.0-35.3
        (1089, 1116, 0),   # 36.3-37.2
        (1939, 2028, 2),   # 64.6-67.6
        (2080, 2172, 2),   # 69.3-72.4
        (2183, 2232, 3),   # 72.8-74.4 (starts on cut 2183)
        (2280, 2306, 4),   # 76.0-76.9 (starts on cut 2280)
        (3019, 3039, 6),   # 100.6-101.3
        (3429, 3690, 6),   # 114.3-123.0
    ]
    # Build step mask per segment and smooth with Gaussian sigma=2.5 (matching settle.py line 30)
    def gauss_exact(x, sigma):
        r = int(round(4.0 * sigma))
        k = np.arange(-r, r + 1)
        w = np.exp(-0.5 * (k / sigma) ** 2)
        w /= w.sum()
        return np.convolve(np.pad(x, (r, r), mode="edge"), w, mode="valid")

    for si, s in enumerate(segs):
        a, b = s["start"], s["end"]
        step = np.zeros(b - a)
        for r0, r1, rseg in first_pass_runs:
            if rseg == si:
                step[r0 - a:r1 - a + 1] = 1.0
        if step.any():
            fl_est[a:b] = np.maximum(fl_est[a:b], gauss_exact(step, 2.5))

    JOINS = [
        {"id": "J01", "frame": 92,   "blend": [88, 97],     "direction": "1st -> 2nd", "seg": 0, "desc": "Footage start (to_game RAMP 88-97)", "basis": "measured"},
        {"id": "J02", "frame": 899,  "blend": [893, 905],   "direction": "2nd -> 1st", "seg": 0, "desc": "Floor work 1 IN (seated, 30.0s)",    "basis": "inferred (±1f)"},
        {"id": "J03", "frame": 1059, "blend": [1053, 1065], "direction": "1st -> 2nd", "seg": 0, "desc": "Floor work 1 OUT (35.3s)",           "basis": "inferred (±1f)"},
        {"id": "J04", "frame": 1089, "blend": [1083, 1095], "direction": "2nd -> 1st", "seg": 0, "desc": "Floor work 2 IN (hands, 36.3s)",     "basis": "inferred (±1f)"},
        {"id": "J05", "frame": 1116, "blend": [1110, 1122], "direction": "1st -> 2nd", "seg": 0, "desc": "Floor work 2 OUT (37.2s)",           "basis": "inferred (±1f)"},
        {"id": "J06", "frame": 1939, "blend": [1933, 1945], "direction": "2nd -> 1st", "seg": 2, "desc": "Floor work 3 IN (hands, 64.6s)",     "basis": "inferred (±1f)"},
        {"id": "J07", "frame": 2028, "blend": [2022, 2034], "direction": "1st -> 2nd", "seg": 2, "desc": "Floor work 3 OUT (67.6s)",           "basis": "inferred (±1f)"},
        {"id": "J08", "frame": 2080, "blend": [2074, 2086], "direction": "2nd -> 1st", "seg": 2, "desc": "Floor work 4 IN (hands/seat, 69.3s)","basis": "inferred (±1f)"},
        {"id": "J09", "frame": 2172, "blend": [2166, 2178], "direction": "1st -> 2nd", "seg": 2, "desc": "Floor work 4 OUT (72.4s, pre-cut)",  "basis": "inferred (±1f)"},
        {"id": "J10", "frame": 2232, "blend": [2226, 2238], "direction": "1st -> 2nd", "seg": 3, "desc": "Floor work 5 OUT (74.4s)",           "basis": "inferred (±1f)"},
        {"id": "J11", "frame": 2306, "blend": [2300, 2312], "direction": "1st -> 2nd", "seg": 4, "desc": "Floor work 6 OUT (76.9s)",           "basis": "inferred (±1f)"},
        {"id": "J12", "frame": 3019, "blend": [3013, 3025], "direction": "2nd -> 1st", "seg": 6, "desc": "Floor work 7 IN (rHand touch, 100.6s)","basis": "inferred (±1f)"},
        {"id": "J13", "frame": 3039, "blend": [3033, 3045], "direction": "1st -> 2nd", "seg": 6, "desc": "Floor work 7 OUT (101.3s)",          "basis": "inferred (±1f)"},
        {"id": "J14", "frame": 3429, "blend": [3423, 3435], "direction": "2nd -> 1st", "seg": 6, "desc": "Floor work 8 IN (seated, 114.3s)",   "basis": "inferred (±1f)"},
        {"id": "J15", "frame": 3690, "blend": [3684, 3696], "direction": "1st -> 2nd", "seg": 6, "desc": "Floor work 8 OUT (seated, 123.0s)",  "basis": "inferred (±1f)"},
    ]

    def measure_window(f0, b0, b1, seg_idx, label=""):
        s0, s1 = segs[seg_idx]["start"], segs[seg_idx]["end"]
        nb_a, nb_b = max(s0, f0 - 30), min(s1, f0 + 31)   # 2-second neighborhood
        w_a, w_b = max(s0, f0 - 20), min(s1, f0 + 21)     # ±20 frame window
        q_a, q_b = max(s0, b0), min(s1, b1 + 1)           # blend zone (inclusive b1)

        medV = np.nanmedian(V[nb_a:nb_b], axis=0)
        medA = np.nanmedian(A[nb_a:nb_b], axis=0)
        medJ = np.nanmedian(Jk[nb_a:nb_b], axis=0)

        def worst_stats(lo, hi, joint_slice=slice(None)):
            subV = V[lo:hi, joint_slice]
            subA = A[lo:hi, joint_slice]
            subJ = Jk[lo:hi, joint_slice]
            # Worst by absolute acceleration
            iA = np.unravel_index(np.nanargmax(subA), subA.shape)
            fA, jA = lo + int(iA[0]), int(iA[1])
            # Worst by absolute speed
            iV = np.unravel_index(np.nanargmax(subV), subV.shape)
            fV, jV = lo + int(iV[0]), int(iV[1])
            # Worst by absolute jerk
            iJ = np.unravel_index(np.nanargmax(subJ), subJ.shape)
            fJ, jJ = lo + int(iJ[0]), int(iJ[1])
            # Worst acceleration ratio among joints with non-trivial baseline (medA >= 1.0 m/s2)
            mA = medA[joint_slice]
            ratA = np.where(mA[None, :] >= 1.0, subA / np.maximum(mA[None, :], 1e-6), np.nan)
            if np.all(np.isnan(ratA)):
                ratA = subA / np.maximum(mA[None, :], 0.1)
            iR = np.unravel_index(np.nanargmax(ratA), ratA.shape)
            fR, jR = lo + int(iR[0]), int(iR[1])

            # Pop vs slide for worst-A joint and worst-ratio joint
            ps_A = classify_pop_vs_slide(A[:, jA], fA, float(medA[jA]), s0 + 1, s1 - 1)
            ps_R = classify_pop_vs_slide(A[:, jR], fR, float(medA[jR]), s0 + 1, s1 - 1)

            def safe_ratio(val, base):
                if np.isnan(val) or np.isnan(base) or base < 1e-6:
                    return None
                return round(float(val / base), 2)

            return {
                "maxV": {"joint": names[jV], "frame": fV, "val": round(float(V[fV, jV]), 2), "med": round(float(medV[jV]), 2), "ratio": safe_ratio(V[fV, jV], medV[jV])},
                "maxA": {
                    "joint": names[jA], "frame": fA, "val": round(float(A[fA, jA]), 1), "med": round(float(medA[jA]), 1),
                    "ratio": safe_ratio(A[fA, jA], medA[jA]),
                    "V_at_f": round(float(V[fA, jA]), 2), "V_ratio": safe_ratio(V[fA, jA], medV[jA]),
                    "J_at_f": round(float(Jk[fA, jA]), 0) if not np.isnan(Jk[fA, jA]) else None,
                    "J_ratio": safe_ratio(Jk[fA, jA], medJ[jA]),
                    "shape": ps_A,
                },
                "maxA_ratio": {
                    "joint": names[jR], "frame": fR, "val": round(float(A[fR, jR]), 1), "med": round(float(medA[jR]), 1),
                    "ratio": safe_ratio(A[fR, jR], medA[jR]),
                    "V_at_f": round(float(V[fR, jR]), 2), "J_at_f": round(float(Jk[fR, jR]), 0) if not np.isnan(Jk[fR, jR]) else None,
                    "shape": ps_R,
                },
                "maxJ": {"joint": names[jJ], "frame": fJ, "val": round(float(Jk[fJ, jJ]), 0), "med": round(float(medJ[jJ]), 0), "ratio": safe_ratio(Jk[fJ, jJ], medJ[jJ])},
            }

        # Limb length ranges (mm) over ±20 and blend
        core_limbs = ["lUpperArm", "rUpperArm", "lForearm", "rForearm", "lThigh", "rThigh", "lShin", "rShin", "lowerSpine", "upperSpine"]
        limb_delta_w20 = {k: round(float(L_raw[k][w_a:w_b].max() - L_raw[k][w_a:w_b].min()), 1) for k in core_limbs}
        limb_delta_blend = {k: round(float(L_raw[k][q_a:q_b].max() - L_raw[k][q_a:q_b].min()), 1) for k in core_limbs}
        limb_delta_fig_w20 = {k: round(float(L_fig[k][w_a:w_b].max() - L_fig[k][w_a:w_b].min()), 1) for k in core_limbs}
        worst_limb_k = max(limb_delta_w20, key=limb_delta_w20.get)

        # Foot & hand heights and planted foot sliding
        fs_blend = fslide[q_a:q_b]
        fs_w20 = fslide[w_a:w_b]
        f_fs_b = q_a + int(np.nanargmax(fs_blend)) if not np.all(np.isnan(fs_blend)) else q_a
        f_fs_w = w_a + int(np.nanargmax(fs_w20)) if not np.all(np.isnan(fs_w20)) else w_a

        # Pelvis ground plane & vertical
        pel_net_blend = float(np.hypot(P[min(s1 - 1, b1), 0, 0] - P[max(s0, b0), 0, 0], P[min(s1 - 1, b1), 0, 2] - P[max(s0, b0), 0, 2]) * 100.0)
        pel_net_w20 = float(np.hypot(P[w_b - 1, 0, 0] - P[w_a, 0, 0], P[w_b - 1, 0, 2] - P[w_a, 0, 2]) * 100.0)

        # Post-figure.js max acceleration in blend (primary 24)
        subAf = Af[q_a:q_b, :24]
        iAf = np.unravel_index(np.nanargmax(subAf), subAf.shape)
        fAf, jAf = q_a + int(iAf[0]), int(iAf[1])
        medAf = float(np.nanmedian(Af[nb_a:nb_b, jAf]))

        # Angular steps in blend
        rot_blend = {
            "head_max": round(float(np.nanmax(ang_head[q_a:q_b])), 1),
            "ear_max": round(float(np.nanmax(ang_ear[q_a:q_b])), 1),
            "sh_max": round(float(np.nanmax(ang_sh[q_a:q_b])), 1),
            "hip_max": round(float(np.nanmax(ang_hip[q_a:q_b])), 1),
        }

        return {
            "window_20": [int(w_a), int(w_b - 1)],
            "nb_2s": [int(nb_a), int(nb_b - 1)],
            "blend_32": worst_stats(q_a, q_b, slice(None)),
            "blend_24": worst_stats(q_a, q_b, slice(0, 24)),
            "w20_32": worst_stats(w_a, w_b, slice(None)),
            "w20_24": worst_stats(w_a, w_b, slice(0, 24)),
            "fig_blend_24": {
                "joint": names[jAf], "frame": fAf, "val": round(float(Af[fAf, jAf]), 1),
                "med": round(medAf, 1), "ratio": round(float(Af[fAf, jAf] / max(medAf, 0.1)), 2),
            },
            "limbs": {
                "worst_core_w20": {"limb": worst_limb_k, "delta_mm": limb_delta_w20[worst_limb_k], "blend_mm": limb_delta_blend[worst_limb_k]},
                "all_w20_mm": limb_delta_w20,
                "all_blend_mm": limb_delta_blend,
                "fig_worst_w20_mm": round(max(limb_delta_fig_w20.values()), 1),
                "trunk_chord_w20_mm": round(float(L_raw["trunkChord"][w_a:w_b].max() - L_raw["trunkChord"][w_a:w_b].min()), 1),
                "extra_J01": {
                    "lWristHand_mm": round(float(L_raw["lWristHand"][w_a:w_b].max() - L_raw["lWristHand"][w_a:w_b].min()), 1),
                    "chestNeck_mm": round(float(L_raw["chestNeck"][w_a:w_b].max() - L_raw["chestNeck"][w_a:w_b].min()), 1),
                },
            },
            "contacts": {
                "foot_y_blend_cm": [round(float(low_foot_y[q_a:q_b].min()), 1), round(float(low_foot_y[q_a:q_b].max()), 1)],
                "foot_y_w20_cm": [round(float(low_foot_y[w_a:w_b].min()), 1), round(float(low_foot_y[w_a:w_b].max()), 1)],
                "foot_slide_blend_cms": {"max": round(float(fslide[f_fs_b] * 100.0), 1) if not np.isnan(fslide[f_fs_b]) else 0.0, "frame": int(f_fs_b), "joint": fslide_who[f_fs_b]},
                "foot_slide_w20_cms": {"max": round(float(fslide[f_fs_w] * 100.0), 1) if not np.isnan(fslide[f_fs_w]) else 0.0, "frame": int(f_fs_w), "joint": fslide_who[f_fs_w]},
                "lhand_y_blend_cm": [round(float(low_lhand_y[q_a:q_b].min()), 1), round(float(low_lhand_y[q_a:q_b].max()), 1)],
                "rhand_y_blend_cm": [round(float(low_rhand_y[q_a:q_b].min()), 1), round(float(low_rhand_y[q_a:q_b].max()), 1)],
                "lhand_y_w20_cm": [round(float(low_lhand_y[w_a:w_b].min()), 1), round(float(low_lhand_y[w_a:w_b].max()), 1)],
                "rhand_y_w20_cm": [round(float(low_rhand_y[w_a:w_b].min()), 1), round(float(low_rhand_y[w_a:w_b].max()), 1)],
            },
            "pelvis": {
                "v_xz_blend_max": round(float(np.nanmax(pel_v_xz[q_a:q_b])), 2),
                "v_xz_w20_max": round(float(np.nanmax(pel_v_xz[w_a:w_b])), 2),
                "v_xz_nb_med": round(float(np.nanmedian(pel_v_xz[nb_a:nb_b])), 2),
                "a_xz_blend_max": round(float(np.nanmax(pel_a_xz[q_a:q_b])), 1),
                "a_xz_w20_max": round(float(np.nanmax(pel_a_xz[w_a:w_b])), 1),
                "a_xz_nb_med": round(float(np.nanmedian(pel_a_xz[nb_a:nb_b])), 1),
                "net_xz_blend_cm": round(pel_net_blend, 1),
                "net_xz_w20_cm": round(pel_net_w20, 1),
                "y_blend_cm": [round(float(P[q_a:q_b, 0, 1].min() * 100.0), 1), round(float(P[q_a:q_b, 0, 1].max() * 100.0), 1)],
                "v_y_blend_max": round(float(np.nanmax(pel_v_y[q_a:q_b])), 2),
                "a_y_blend_max": round(float(np.nanmax(pel_a_y[q_a:q_b])), 1),
            },
            "rigidity": {
                "hand_err_blend_max_mm": round(float(hand_err[q_a:q_b].max()), 2),
                "ear_err_blend_max": round(float(ear_err[q_a:q_b].max()), 2),
            },
            "rot_deg_per_frame": rot_blend,
        }

    join_results = []
    for jinfo in JOINS:
        f0 = jinfo["frame"]
        b0, b1 = jinfo["blend"]
        res = dict(jinfo)
        res["time_s"] = round(f0 / fps, 2)
        res["blend_s"] = [round(b0 / fps, 2), round(b1 / fps, 2)]
        res["metrics"] = measure_window(f0, b0, b1, jinfo["seg"], jinfo["id"])
        png_name = f"join_{jinfo['id'][1:]}_{f0 / fps:.2f}s.png"
        res["png"] = png_name
        draw_join_strip(P, J, fps, jinfo, fl_est, os.path.join(OUT_DIR, png_name))
        join_results.append(res)

    # Step 4: 10 worst moments in the whole dance NOT at a join (±20 of any join) and NOT at a cut (±3 of any cut)
    excl = np.zeros(N, dtype=bool)
    for c in cuts:
        excl[max(0, c - 3):min(N, c + 4)] = True
    for jinfo in JOINS:
        fc = jinfo["frame"]
        excl[max(0, fc - 20):min(N, fc + 21)] = True

    score = np.nanmax(A, axis=1).copy()
    score[excl | np.isnan(score)] = -1.0
    non_join_results = []
    for rank in range(1, 11):
        f = int(np.argmax(score))
        seg_idx = next(i for i, s in enumerate(segs) if s["start"] <= f < s["end"])
        mwin = measure_window(f, f - 2, f + 2, seg_idx, f"NJ{rank:02d}")
        in1st = any(r0 <= f <= r1 for r0, r1, _ in first_pass_runs) or f < 88
        non_join_results.append({
            "rank": rank,
            "frame": f,
            "time_s": round(f / fps, 2),
            "seg": seg_idx,
            "pass": "1st" if in1st else "2nd",
            "metrics": mwin,
        })
        score[max(0, f - 15):min(N, f + 16)] = -1.0

    # Also measure candidate 99.7s dip (f=2991)
    c99 = measure_window(2991, 2984, 2998, 6, "C99")

    # Step 1 verification numbers (raw vs prepareClip)
    def frame_verif(P_arr, f):
        hy = float(P_arr[f, J["head"], 1])
        lf = float(min(P_arr[f, J[n], 1] for n in ("lHeel", "lToe", "rHeel", "rToe")))
        py = float(P_arr[f, J["pelvis"], 1])
        return {"head_y_m": round(hy, 4), "low_foot_y_m": round(lf, 4), "head_above_foot_m": round(hy - lf, 4), "pelvis_y_m": round(py, 4)}

    standing_mask = low_foot_y < 3.0
    head_above_foot_all = P[:, J["head"], 1] - (low_foot_y / 100.0)
    verif = {
        "frame0_raw": frame_verif(P, 0),
        "frame0_fig": frame_verif(P_fig, 0),
        "frame1260_raw": frame_verif(P, 1260),
        "standing_head_above_foot_m": {
            "median": round(float(np.median(head_above_foot_all[standing_mask])), 3),
            "p95": round(float(np.percentile(head_above_foot_all[standing_mask], 95)), 3),
            "max": round(float(head_above_foot_all[standing_mask].max()), 3),
        },
        "median_bone_lengths_m": {
            k: round(float(np.median(L_raw[k])) / 1000.0, 4)
            for k in ("lUpperArm", "lForearm", "lThigh", "lShin", "lowerSpine", "upperSpine")
        },
        "global_xyz_range_m": {
            "x": [round(float(P[:, :, 0].min()), 3), round(float(P[:, :, 0].max()), 3)],
            "y": [round(float(P[:, :, 1].min()), 3), round(float(P[:, :, 1].max()), 3)],
            "z": [round(float(P[:, :, 2].min()), 3), round(float(P[:, :, 2].max()), 3)],
        },
    }

    summary = {
        "verification": verif,
        "joins": join_results,
        "non_join_top10": non_join_results,
        "candidate_99_7s": c99,
    }
    json_path = os.path.join(OUT_DIR, "metrics.json")
    with open(json_path, "w") as fh:
        json.dump(summary, fh, indent=2)
    print(f"Wrote {len(join_results)} PNG strips and {json_path}")

    # Compact console overview
    print("\n=== JOINS OVERVIEW ===")
    for jr in join_results:
        mt = jr["metrics"]
        b32 = mt["blend_32"]["maxA"]
        b24 = mt["blend_24"]["maxA"]
        bR = mt["blend_24"]["maxA_ratio"]
        f24 = mt["fig_blend_24"]
        ll = mt["limbs"]["worst_core_w20"]
        ct = mt["contacts"]
        pl = mt["pelvis"]
        print(
            f"{jr['id']} f={jr['frame']:4d} ({jr['time_s']:6.2f}s) {jr['direction']:10s} | "
            f"blend24 A={b24['val']:5.1f}({b24['joint']:7s}@{b24['frame']:4d},{b24['ratio']}x,{b24['shape']['kind']:6s}) "
            f"ratio24={bR['ratio']}x({bR['joint']:7s}@{bR['frame']:4d}) fig24={f24['val']:5.1f} | "
            f"limbΔ={ll['delta_mm']:4.1f}mm({ll['limb']}) | slide={ct['foot_slide_blend_cms']['max']:5.1f}cm/s | "
            f"pelVxz={pl['v_xz_blend_max']:.2f}/{pl['v_xz_nb_med']:.2f} pelAxz={pl['a_xz_blend_max']:4.1f}/{pl['a_xz_nb_med']:4.1f}"
        )

    print("\n=== TOP 10 NON-JOIN MOMENTS ===")
    for nj in non_join_results:
        mt = nj["metrics"]
        b32 = mt["blend_32"]["maxA"]
        b24 = mt["blend_24"]["maxA"]
        f24 = mt["fig_blend_24"]
        ll = mt["limbs"]["worst_core_w20"]
        ct = mt["contacts"]
        pl = mt["pelvis"]
        print(
            f"#{nj['rank']:2d} f={nj['frame']:4d} ({nj['time_s']:6.2f}s, {nj['pass']}) | "
            f"A32={b32['val']:5.1f}({b32['joint']:7s},{b32['ratio']}x,{b32['shape']['kind']:6s}) "
            f"A24={b24['val']:5.1f}({b24['joint']:7s},{b24['ratio']}x) fig24={f24['val']:5.1f} | "
            f"V={b32['V_at_f']:5.2f}({b32['V_ratio']}x) J={b32['J_at_f']}({b32['J_ratio']}x) | "
            f"limbΔ={ll['delta_mm']:3.1f}mm | slide={ct['foot_slide_blend_cms']['max']:5.1f} | pelVxz={pl['v_xz_blend_max']:.2f}"
        )


if __name__ == "__main__":
    main()
