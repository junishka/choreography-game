"""Verification and measurement script for the four candidate remade variations."""
import json, os, re, subprocess
import numpy as np

D = "RUN/out/remade"

CHORDS = {
    0: {9, 0, 4, 7, 11},  # Am9
    1: {5, 9, 0, 4},      # Fmaj7
    2: {2, 6, 9, 11, 4},  # D6/9
    3: {7, 11, 2, 4, 9},  # G6/9
}
ORG_CHORDS = {
    0: [57, 60, 64, 71],
    1: [53, 57, 60, 64],
    2: [50, 54, 57, 59, 64],
    3: [55, 59, 62, 64, 69],
}
# Piet's viola line TUNE_SEVEN[3]
PIET_BARS = [
    [(72, 4), (74, 4), (76, 4)],
    [(76, 4), (72, 4), (69, 4)],
    [(74, 4), (78, 4), (76, 4)],
    [(74, 4), (76, 4), (79, 4)],
]
PIET_AT = {}
for b, row in enumerate(PIET_BARS):
    p = b * 12
    for m, d in row:
        for k in range(d):
            PIET_AT[p + k] = m
        p += d

def lufs(path, ss=None, to=None):
    cmd = ["ffmpeg", "-v", "info", "-f", "f32le", "-ar", "44100", "-ac", "2"]
    if ss is not None: cmd += ["-ss", f"{ss:.3f}"]
    if to is not None: cmd += ["-to", f"{to:.3f}"]
    cmd += ["-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"]
    txt = subprocess.run(cmd, capture_output=True, text=True).stderr
    mi = re.findall(r"I:\s+([-\d.]+)\s+LUFS", txt)
    mtp = re.findall(r"Peak:\s+([-\d.]+)\s+dBFS", txt)
    return (float(mi[-1]) if mi else None), (float(mtp[-1]) if mtp else None)

def herring_chord(p):
    if p < 13: return 0
    if p < 26: return 1
    if p < 32: return 2
    if p < 39: return 3
    return 0

def mooring_chord(p):
    return int(p) // 12

# Re-encode the 4 tuned variants
for n in ["herring-remade-A", "herring-remade-B", "mooring-noor-remade-A", "mooring-noor-remade-B"]:
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", "44100", "-ac", "2",
         "-i", f"{D}/{n}.f32", "-b:a", "192k", f"{D}/{n}.mp3"],
        check=True,
    )

print("=== STAGE MEASUREMENTS ===")
all_names = [
    "herring-restored", "herring-remade-now", "herring-remade-A", "herring-remade-B",
    "mooring-noor-restored", "mooring-noor-remade-now", "mooring-noor-remade-A", "mooring-noor-remade-B",
]
for n in all_names:
    f32 = f"{D}/{n}.f32"
    x = np.fromfile(f32, dtype="<f4").reshape(-1, 2)
    pk = float(np.max(np.abs(x)))
    pk_db = 20 * np.log10(pk + 1e-12)
    env = np.max(np.abs(x), axis=1)
    above = np.where(env > 1e-3)[0]
    sil = above[-1] / 44100.0 if len(above) else 0.0
    notes = json.load(open(f"{D}/{n}.json"))
    t0_first = min(ev["t0"] for ev in notes)
    t0_last = max(ev["t0"] for ev in notes)
    t1_last = max(ev["t1"] for ev in notes)
    # Active phrase: from first onset to end of last note (matching restored vs remade over their full sounding phrase)
    i_full, tp = lufs(f32)
    i_act, _ = lufs(f32, max(0.0, t0_first - 0.05), min(len(x) / 44100.0, t1_last))
    # Also measure over the phrase body (first onset to last chord onset)
    i_body, _ = lufs(f32, max(0.0, t0_first - 0.05), t0_last)
    print(f"{n:24s} | full:{i_full:6.2f} | act:{i_act:6.2f} | body:{i_body:6.2f} LUFS | TP:{tp:6.2f} | pk:{pk:.3f} ({pk_db:5.1f}dB) | first:{t0_first:5.2f}s lastOn:{t0_last:5.2f}s t1:{t1_last:5.2f}s sil:{sil:5.2f}s | notes:{len(notes)}")

print("\n=== HARMONIC, EMPTY-PULSE, AND CLASH CHECKS (FROM RENDERED JSON) ===")
for n in ["herring-remade-A", "herring-remade-B"]:
    notes = json.load(open(f"{D}/{n}.json"))
    bad_empty = []
    bad_chord = []
    insts = set()
    # Check pulse-level empty 13ths (pulses 12, 25, 38 -> times ~ 7.04, 14.13, 21.22)
    # Use grid times and pulse indices
    p0_t = min(ev["grid"] for ev in notes)
    psec = 0.4 / 0.734
    empty_windows = [(p0_t + p * psec, p0_t + (p + 1) * psec) for p in (12, 25, 38)]
    for ev in notes:
        insts.add(ev["inst"])
        p = int(round(ev["pulse"]))
        if p in (12, 25, 38):
            bad_empty.append((p, ev["inst"], ev["midi"], "ONSET IN 13TH"))
        # Also verify no note rings into the 13th pulse (t1 <= empty_start + 0.02)
        for idx, (es, ee) in zip((12, 25, 38), empty_windows):
            if ev["t0"] < es and ev["t1"] > es + 0.05:
                bad_empty.append((p, ev["inst"], ev["midi"], f"RINGS INTO {idx}: t1={ev['t1']:.3f} vs {es:.3f}"))
        c = herring_chord(p)
        if ev["inst"] == "band-chord":
            continue  # pulse 39 Am9 chord
        if (ev["midi"] % 12) not in CHORDS[c]:
            bad_chord.append((p, ev["inst"], ev["midi"], c))
    # Pairwise checks:
    # (1) Melodic/upper voices (clarinet, viola, marimba): zero minor 2nd (1), major 2nd (d=2), tritone (6), major 7th (11)
    # (2) All sounding voices incl. organ pad & bass: zero minor 2nd (d=1), minor 9th (d=13), tritone (ic=6)
    mel_clashes = []
    harsh_rubs = []
    for p in range(40):
        t_mid = p0_t + (p + 0.25) * psec
        act = [ev for ev in notes if ev["t0"] <= t_mid < ev["t1"] - 0.02 and ev["inst"] != "band-chord"]
        for i in range(len(act)):
            for j in range(i + 1, len(act)):
                a, b = act[i], act[j]
                if a["inst"] == b["inst"]: continue
                d = abs(a["midi"] - b["midi"])
                ic = d % 12
                if d in (1, 13) or ic == 6:
                    harsh_rubs.append((p, a["inst"], a["midi"], b["inst"], b["midi"], d))
                if a["inst"] in ("band-clarinet", "band-viola", "band-marimba") and b["inst"] in ("band-clarinet", "band-viola", "band-marimba"):
                    if ic in (1, 11, 6) or d == 2:
                        mel_clashes.append((p, a["inst"], a["midi"], b["inst"], b["midi"], d))
    allowed = {"band-clarinet", "band-viola", "band-bassclar", "band-marimba", "band-organ", "band-chord"}
    assert insts.issubset(allowed), f"Disallowed instrument in {n}: {insts - allowed}"
    print(f"{n}: insts={sorted(insts)} | bad_empty={len(bad_empty)} | bad_chord={len(bad_chord)} | mel_clashes={len(mel_clashes)} | harsh_rubs={len(harsh_rubs)}")
    for x in bad_empty: print("  EMPTY ISSUE:", x)
    for x in bad_chord: print("  CHORD ISSUE:", x)
    for x in mel_clashes: print("  MEL CLASH:", x)
    for x in harsh_rubs: print("  HARSH RUB:", x)

for n in ["mooring-noor-remade-A", "mooring-noor-remade-B"]:
    notes = json.load(open(f"{D}/{n}.json"))
    bad_empty = []
    bad_chord = []
    piet_clashes = []
    pair_clashes = []
    insts = set()
    p0_t = min(ev["grid"] for ev in notes)
    # tempoMap: [[0,1],[16,2/3],[34,1]]
    def m_time(p):
        if p <= 16: return p0_t + p * 0.4
        if p <= 34: return p0_t + 16 * 0.4 + (p - 16) * 0.6
        return p0_t + 16 * 0.4 + 18 * 0.6 + (p - 34) * 0.4
    p14_s, p14_e = m_time(14), m_time(15)
    for ev in notes:
        insts.add(ev["inst"])
        p = int(round(ev["pulse"]))
        if p == 14:
            bad_empty.append((p, ev["inst"], ev["midi"], "ONSET ON PULSE 14"))
        if ev["t0"] < p14_s and ev["t1"] > p14_s + 0.02:
            bad_empty.append((p, ev["inst"], ev["midi"], f"RINGS INTO P14: t1={ev['t1']:.3f} vs {p14_s:.3f}"))
        c = mooring_chord(p)
        if ev["inst"] != "band-chord" and (ev["midi"] % 12) not in CHORDS[c]:
            bad_chord.append((p, ev["inst"], ev["midi"], c))
    for p in range(48):
        if p == 14: continue
        t_mid = m_time(p) + 0.12
        act = [ev for ev in notes if ev["t0"] <= t_mid < ev["t1"] - 0.02 and ev["inst"] != "band-chord"]
        # Horn/organ vs Piet's viola
        pm = PIET_AT[p]
        for ev in act:
            d = abs(ev["midi"] - pm)
            ic = d % 12
            if ic in (1, 2, 6, 10, 11):
                piet_clashes.append((p, ev["inst"], ev["midi"], "piet", pm, ic))
        # Horn vs single-voice organ
        for i in range(len(act)):
            for j in range(i + 1, len(act)):
                a, b = act[i], act[j]
                d = abs(a["midi"] - b["midi"])
                ic = d % 12
                if ic in (1, 2, 6, 10, 11):
                    pair_clashes.append((p, a["inst"], a["midi"], b["inst"], b["midi"], ic))
    allowed = {"band-horn", "band-chord", "band-organ"}
    assert insts.issubset(allowed), f"Disallowed instrument in {n}: {insts - allowed}"
    print(f"{n}: insts={sorted(insts)} | bad_p14={len(bad_empty)} | bad_chord={len(bad_chord)} | piet_clashes={len(piet_clashes)} | horn_vs_orgVoice_clashes={len(pair_clashes)}")
    for x in bad_empty: print("  P14 ISSUE:", x)
    for x in bad_chord: print("  CHORD ISSUE:", x)
    for x in piet_clashes: print("  PIET CLASH:", x)
    for x in pair_clashes: print("  PAIR CLASH:", x)

print("\n=== PIANO ARRANGEMENT SMOKE CHECK ===")
for n in ["piano_herring-remade-A", "piano_herring-remade-B", "piano_mooring-noor-remade-A", "piano_mooring-noor-remade-B"]:
    x = np.fromfile(f"{D}/{n}.f32", dtype="<f4").reshape(-1, 2)
    notes = json.load(open(f"{D}/{n}.json"))
    pk = float(np.max(np.abs(x)))
    assert np.isfinite(x).all() and pk > 0.01 and pk < 1.0, f"Piano check failed for {n}: pk={pk}"
    insts = sorted({ev["inst"] for ev in notes})
    print(f"{n:28s} | notes:{len(notes):3d} | pk:{pk:.3f} | insts:{insts}")