#!/usr/bin/env python3
"""
Verification suite for Chapter 4 (Mooring, Piet Sorley's half — Rounds One & Two: P, Q, R, S, T).

Checks:
  1. out4/versions.json: every version (P, Q, R, S, T) & every form (alone, loop,
     together_wrist, together_empty, remade) sums strictly to 36.0 pulses with no gaps
     or overlaps per monophonic track; prints how many of the 36 pulses have a new note
     onset across the ensemble; every note belongs to the chord under its pulse; zero
     seconds (1,2), sevenths (10,11), or tritones (6) between the leading line and Noor's
     French horn (and across all simultaneous instrument pairs).
  2. out4/answer.md and out4/answer-2.md (when present): every pulse-by-pulse composition
     table sums strictly to 36.0 pulses with no gaps.
  3. out4/sketch/*.mp3: zero clipping on every file; every musical sketch within +/-2.0 dB
     integrated loudness (LUFS) of now4/ref-noor-certain.f32; section RMS continuity on
     piece-so-far-4-P/Q/R/S/T.mp3; bare foot vs falling rope level relationship.

Run from out4/ or anywhere:
    python3 /path/to/out4/check.py
"""

import json
import os
import re
import subprocess
import sys

import numpy as np

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
RUN_DIR = os.path.abspath(os.path.join(HERE, ".."))
VERSIONS_PATH = os.path.join(HERE, "versions.json")
ANSWER_PATHS = [
    ("answer.md", os.path.join(HERE, "answer.md")),
    ("answer-2.md", os.path.join(HERE, "answer-2.md")),
]
SKETCH_DIR = os.path.join(HERE, "sketch")
REF_NOOR_F32 = os.path.join(RUN_DIR, "now4", "ref-noor-certain.f32")
REF_NOOR_F32 = os.environ.get("REF_NOOR_F32", REF_NOOR_F32)  # added from the Mac: the render is not filed; make it with jobs-what-plays-now.json and name it here
SR = 44100
TOP_JOIN_SEC = 66.89560399636695

PC = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4,
    "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9,
    "A#": 10, "Bb": 10, "B": 11,
}


def note_pc(note_str):
    return PC[note_str[:-1]]


def measure_lufs_f32(path):
    proc = subprocess.run(
        [
            "ffmpeg", "-nostats", "-hide_banner",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", path,
            "-af", "ebur128", "-f", "null", "-",
        ],
        capture_output=True,
        check=True,
    )
    found = re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", proc.stderr.decode("utf-8", errors="replace"))
    return float(found[-1])


def decode_mp3_and_measure(path):
    proc_l = subprocess.run(
        ["ffmpeg", "-nostats", "-hide_banner", "-i", path, "-af", "ebur128", "-f", "null", "-"],
        capture_output=True,
        check=True,
    )
    found = re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", proc_l.stderr.decode("utf-8", errors="replace"))
    lufs = float(found[-1])

    proc_p = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"],
        capture_output=True,
        check=True,
    )
    pcm = np.frombuffer(proc_p.stdout, dtype="<f4").reshape(-1, 2)
    peak = float(np.max(np.abs(pcm)))
    clipped = int(np.sum(np.abs(pcm) >= 0.999))
    dur = len(pcm) / SR
    return pcm, dur, lufs, peak, clipped


def rms_db(arr):
    return float(20.0 * np.log10(np.sqrt(np.mean(arr.astype(np.float64) ** 2)) + 1e-12))


def check_versions(data):
    print("=== 1. VERSIONS.JSON: 36-PULSE SUMS, NEW-NOTE PULSE COUNT, CHORDS, COUNTERPOINT ===")
    chords_def = {k: set(PC[x] for x in v) for k, v in data["chords_definition"].items()}
    errors = []

    for vk, v in data["versions"].items():
        chords = v["chords_by_pulse"]
        lead = v["lead_instrument"]
        if len(chords) != 36:
            errors.append(f"{vk}: chords_by_pulse length {len(chords)} != 36")

        for fk, f in v["forms"].items():
            by_inst = {}
            onset_pulses = set()
            chord_errs = 0
            for ev in f["notes"]:
                inst = ev["instrument"]
                p = float(ev["pulse"])
                L = float(ev["length"])
                n = ev["note"]
                onset_pulses.add(p)
                if p < 1.0 or p + L > 37.0001 or L <= 0:
                    errors.append(f"{vk}.{fk}.{inst}: out of bounds p={p} L={L}")
                by_inst.setdefault(inst, []).append(ev)
                q = p
                while q < p + L - 1e-6:
                    idx = int(np.floor(q)) - 1
                    ch = chords[idx]
                    if note_pc(n) not in chords_def[ch]:
                        chord_errs += 1
                        errors.append(f"{vk}.{fk}.{inst} p={q}: {n} not in {ch}")
                    q += 0.5

            track_summaries = []
            for inst, evs in sorted(by_inst.items()):
                evs_s = sorted(evs, key=lambda x: x["pulse"])
                cur = 1.0
                sounding = 0.0
                rests = 0.0
                for ev in evs_s:
                    p = float(ev["pulse"])
                    L = float(ev["length"])
                    if p < cur - 1e-6:
                        errors.append(f"{vk}.{fk}.{inst}: overlap at pulse {p} (prev ended {cur})")
                    if p > cur + 1e-6:
                        rests += (p - cur)
                    sounding += L
                    cur = p + L
                if cur < 37.0 - 1e-6:
                    rests += (37.0 - cur)
                total = sounding + rests
                if abs(total - 36.0) > 1e-6:
                    errors.append(f"{vk}.{fk}.{inst}: total pulses {total} != 36.0")
                track_summaries.append(f"{inst}={sounding:.0f}+{rests:.0f}r={total:.0f}")

            lead_horn_clashes = 0
            any_pair_clashes = 0
            for step in range(2, 74):  # 1.0 .. 36.5
                t = step / 2.0
                active = [
                    (ev["instrument"], ev["note"])
                    for ev in f["notes"]
                    if ev["pulse"] <= t < ev["pulse"] + ev["length"]
                ]
                for i in range(len(active)):
                    for j in range(i + 1, len(active)):
                        i1, n1 = active[i]
                        i2, n2 = active[j]
                        iv = abs(note_pc(n1) - note_pc(n2)) % 12
                        iv = min(iv, 12 - iv)
                        if iv in (1, 2, 6):
                            any_pair_clashes += 1
                            if {i1, i2} == {lead, "horn"}:
                                lead_horn_clashes += 1
                            errors.append(
                                f"{vk}.{fk} p={t}: dissonance iv={iv} between {i1}({n1}) and {i2}({n2})"
                            )

            print(
                f"  {vk}.{fk:14s} | new_notes={len(onset_pulses):2d}/36 | "
                f"{', '.join(track_summaries):56s} | "
                f"chord_err={chord_errs} | lead_horn={lead_horn_clashes} | all_pair={any_pair_clashes}"
            )
    return errors


def check_answer_tables():
    print("\n=== 2. MARKDOWN PULSE TABLES (MUST SUM TO 36 WITH NO GAPS) ===")
    errors = []
    for fname, fpath in ANSWER_PATHS:
        if not os.path.exists(fpath):
            print(f"  ({fname} not present — skipped)")
            continue
        with open(fpath, "r", encoding="utf-8") as f:
            lines = f.readlines()

        table_idx = 0
        i = 0
        while i < len(lines):
            line = lines[i].strip()
            if line.startswith("|") and "Pulses" in line and ("Len" in line or "Chord" in line):
                header = [c.strip() for c in line.strip("|").split("|")]
                if "Pulses" in header and "Len" in header:
                    p_col = header.index("Pulses")
                    l_col = header.index("Len")
                    j = i + 2
                    total = 0.0
                    expected_next = 1.0
                    rows = 0
                    table_idx += 1
                    label = f"{fname} Table #{table_idx}"
                    for k in range(i - 1, max(-1, i - 6), -1):
                        if lines[k].strip().startswith("#") or lines[k].strip().startswith("**"):
                            label = f"{fname}: " + lines[k].strip().lstrip("#* ").rstrip("*")
                            break
                    while j < len(lines) and lines[j].strip().startswith("|"):
                        cols = [c.strip() for c in lines[j].strip().strip("|").split("|")]
                        if len(cols) > max(p_col, l_col):
                            p_str = cols[p_col]
                            l_str = cols[l_col]
                            m_len = re.match(r"^(\d+(?:\.\d+)?)$", l_str)
                            m_rng = re.match(r"^(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?$", p_str)
                            if m_len and m_rng:
                                L = float(m_len.group(1))
                                p0 = float(m_rng.group(1))
                                p1 = float(m_rng.group(2)) if m_rng.group(2) else p0
                                if abs(p0 - expected_next) > 1e-6:
                                    errors.append(f"[{label}]: gap/overlap at pulse {p0} (expected {expected_next})")
                                if abs((p1 - p0 + 1.0) - L) > 1e-6:
                                    errors.append(f"[{label}]: span {p0}-{p1} != len {L}")
                                total += L
                                expected_next = p0 + L
                                rows += 1
                        j += 1
                    ok = abs(total - 36.0) < 1e-6 and abs(expected_next - 37.0) < 1e-6
                    status = "PASS" if ok else "FAIL"
                    if not ok:
                        errors.append(f"[{label}]: sum={total} (expected 36.0)")
                    print(f"  [{status}] {label:70s} | rows={rows:2d} | sum={total:.1f}")
                    i = j
                    continue
            i += 1
    return errors


def check_audio():
    print("\n=== 3. AUDIO CHECKS: CLIPPING & LOUDNESS VS REF-NOOR-CERTAIN ===")
    errors = []
    ref_lufs = measure_lufs_f32(REF_NOOR_F32)
    print(f"  Reference now4/ref-noor-certain.f32 : {ref_lufs:.2f} LUFS (target window: {ref_lufs-2.0:.2f} to {ref_lufs+2.0:.2f} LUFS)")

    mp3s = sorted(fn for fn in os.listdir(SKETCH_DIR) if fn.endswith(".mp3"))
    foot_lufs = rope_lufs = None
    for fn in mp3s:
        path = os.path.join(SKETCH_DIR, fn)
        pcm, dur, lufs, peak, clipped = decode_mp3_and_measure(path)
        diff = lufs - ref_lufs
        is_sfx = fn in ("foot.mp3", "rope.mp3")
        if fn == "foot.mp3":
            foot_lufs = lufs
        elif fn == "rope.mp3":
            rope_lufs = lufs

        clip_ok = (clipped == 0 and peak < 0.999)
        loud_ok = True if is_sfx else (abs(diff) <= 2.0)
        if not clip_ok:
            errors.append(f"{fn}: clipped samples={clipped}, peak={peak:.4f}")
        if not loud_ok:
            errors.append(f"{fn}: loudness {lufs:.2f} LUFS is {diff:+.2f} dB from ref ({ref_lufs:.2f})")

        tag = "SFX " if is_sfx else ("PASS" if (clip_ok and loud_ok) else "FAIL")
        pk_db = 20.0 * np.log10(max(peak, 1e-9))
        print(
            f"  [{tag}] {fn:30s} | dur={dur:5.1f}s | LUFS={lufs:6.2f} ({diff:+5.2f} dB) | "
            f"peak={peak:.3f} ({pk_db:6.2f} dBFS) | clipped={clipped}"
        )

        if fn.startswith("piece-so-far-4-"):
            j_idx = int(round(TOP_JOIN_SEC * SR))
            lo_r = rms_db(pcm[int(0.05 * SR):int(17.6 * SR)])
            he_r = rms_db(pcm[int(17.6 * SR):int(47.6 * SR)])
            no_r = rms_db(pcm[int(47.7 * SR):j_idx])
            pi_r = rms_db(pcm[j_idx:j_idx + int(14.4 * SR)])
            print(f"         section RMS dB -> Laying Out={lo_r:.2f} | Herring={he_r:.2f} | Noor={no_r:.2f} | Piet={pi_r:.2f}")

    if foot_lufs is not None and rope_lufs is not None:
        if rope_lufs >= foot_lufs:
            errors.append(f"rope.mp3 ({rope_lufs:.2f} LUFS) should be softer than foot.mp3 ({foot_lufs:.2f} LUFS)")
        else:
            print(f"  [PASS] SFX balance: rope.mp3 ({rope_lufs:.2f} LUFS) is {foot_lufs - rope_lufs:.2f} dB softer than foot.mp3 ({foot_lufs:.2f} LUFS)")

    return errors


def main():
    with open(VERSIONS_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    errs = []
    errs.extend(check_versions(data))
    errs.extend(check_answer_tables())
    errs.extend(check_audio())

    print("\n=== SUMMARY ===")
    if errs:
        print(f"FAILED with {len(errs)} error(s):")
        for e in errs:
            print("  -", e)
        sys.exit(1)
    else:
        print("ALL CHECKS PASSED (0 errors).")
        sys.exit(0)


if __name__ == "__main__":
    main()
