#!/usr/bin/env python3
"""
Verification script for Chapter 3 (Mooring, Noor's half).

Checks:
  1. Every version in versions.json has 48 chords, valid note spans in [0, 48],
     no gaps or overlaps when notes and rests are tallied (sums to 48.0),
     matching knuckle onsets, and clean stage endings.
  2. Every note of every instrument belongs to the chord named beside it.
  3. Noor's bass clarinet line against Piet's viola line (TUNE_SEVEN[3]) makes
     no seconds (1, 2), sevenths (10, 11), or tritones (6) mod 12 wherever both
     sound together (checked at 0.5-pulse resolution across all 48 pulses).
  4. If answer.md is present, parses its pulse-by-pulse tables and confirms
     every table sums to 48.0 pulses with no gaps and matches versions.json.
  5. No rendered sketch in sketch/ clips (peak < 1.0, 0 samples >= 1.0).
  6. Every musical sketch (mooring-*.mp3, piece-so-far-*.mp3) is within 2.0 dB
     integrated loudness (EBU R128 LUFS) of ref_b_certain.f32 / ref_laying-out-certain.mp3.

Run from out/ or anywhere:
    python3 out/check.py
"""

import json
import os
import re
import subprocess
import sys
from collections import Counter

import numpy as np

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
VERSIONS_PATH = os.path.join(OUT_DIR, "versions.json")
ANSWER_PATH = os.path.join(OUT_DIR, "answer.md")
SKETCH_DIR = os.path.join(OUT_DIR, "sketch")
REF_F32 = os.path.join(OUT_DIR, "ref_b_certain.f32")
REF_MP3 = os.path.join(OUT_DIR, "ref_laying-out-certain.mp3")

PC = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3,
    "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8,
    "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}
FORBIDDEN_IC = {1: "m2/m9", 2: "M2/M9", 6: "tritone", 10: "m7", 11: "M7"}
IC_NAME = {
    0: "P1/P8", 1: "m2", 2: "M2", 3: "m3", 4: "M3", 5: "P4",
    6: "TT", 7: "P5", 8: "m6", 9: "M6", 10: "m7", 11: "M7",
}


def note_pc_name(note_str):
    return note_str[:-1]


def note_to_midi(note_str):
    return (int(note_str[-1]) + 1) * 12 + PC[note_str[:-1]]


def measure_audio(path, raw_f32=False):
    fmt = ["-f", "f32le", "-ar", "44100", "-ac", "2"] if raw_f32 else []
    # Integrated loudness via ebur128
    p1 = subprocess.run(
        ["ffmpeg", "-nostats", "-hide_banner", *fmt, "-i", path, "-af", "ebur128", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    lufs = float(re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", p1.stderr)[-1])

    # Peak & clip count via decoded float32 PCM
    if raw_f32:
        x = np.fromfile(path, dtype="<f4").reshape(-1, 2)
    else:
        p2 = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ar", "44100", "-ac", "2", "-"],
            capture_output=True,
            check=True,
        )
        x = np.frombuffer(p2.stdout, dtype="<f4").reshape(-1, 2)

    peak = float(np.max(np.abs(x)))
    clipped = int(np.sum(np.abs(x) >= 1.0))
    dur = len(x) / 44100.0
    return lufs, peak, clipped, dur


def build_monophonic_timeline(events):
    """Expand a sorted non-overlapping list of [start, len, note] into contiguous note+rest rows over [0, 48]."""
    evs = sorted(events, key=lambda e: e[0])
    rows = []
    cur = 0.0
    overlaps = []
    for sp, lp, note in evs:
        if sp < cur - 1e-9:
            overlaps.append((cur, sp, note))
        if sp > cur + 1e-9:
            rows.append((cur, sp - cur, "rest"))
        rows.append((sp, lp, note))
        cur = sp + lp
    if cur < 48.0 - 1e-9:
        rows.append((cur, 48.0 - cur, "rest"))
    return rows, overlaps


def build_chordal_timeline(events):
    """Group chordal instrument events by (start, len) and build contiguous chord+rest rows over [0, 48]."""
    by_span = {}
    for sp, lp, note in events:
        by_span.setdefault((sp, lp), []).append(note)
    spans = sorted(by_span.keys(), key=lambda s: s[0])
    rows = []
    cur = 0.0
    overlaps = []
    for sp, lp in spans:
        if sp < cur - 1e-9:
            overlaps.append((cur, sp, by_span[(sp, lp)]))
        if sp > cur + 1e-9:
            rows.append((cur, sp - cur, ["rest"]))
        rows.append((sp, lp, by_span[(sp, lp)]))
        cur = sp + lp
    if cur < 48.0 - 1e-9:
        rows.append((cur, 48.0 - cur, ["rest"]))
    return rows, overlaps


def check_answer_tables(data):
    """Parse pulse-by-pulse tables from answer.md (marked with HTML comment markers) and verify exact match."""
    if not os.path.exists(ANSWER_PATH):
        return ["SKIP: out/answer.md not yet written"], True

    text = open(ANSWER_PATH, "r", encoding="utf-8").read()
    pattern = re.compile(r"<!--\s*TABLE:([ABC]):([a-z_]+)\s*-->\s*\n(.*?)(?=\n<!--|\n###|\n##|\Z)", re.S)
    matches = pattern.findall(text)
    if not matches:
        return ["FAIL: No marked tables found in out/answer.md"], False

    msgs = []
    ok = True
    seen = set()
    for ver_id, inst_name, block in matches:
        seen.add((ver_id, inst_name))
        rows = []
        for line in block.splitlines():
            line = line.strip()
            if not line.startswith("|") or line.startswith("|---"):
                continue
            cols = [c.strip().strip("`") for c in line.strip("|").split("|")]
            if len(cols) < 4 or cols[0] in ("Start", "Pulse"):
                continue
            # Expected columns: Pulse | Length | Count | Note(s) | Chord | ...
            try:
                sp = float(cols[0])
                lp = float(cols[1])
            except ValueError:
                continue
            note_cell = cols[3].replace("♯", "#")
            rows.append((sp, lp, note_cell))

        # Check contiguity and sum == 48.0
        cur = 0.0
        total = 0.0
        gap_err = []
        for sp, lp, nc in rows:
            if abs(sp - cur) > 1e-6:
                gap_err.append(f"expected {cur}, got {sp}")
            total += lp
            cur = sp + lp
        if abs(total - 48.0) > 1e-6 or abs(cur - 48.0) > 1e-6 or gap_err:
            ok = False
            msgs.append(f"FAIL answer.md table {ver_id}/{inst_name}: sum={total:.2f}, end={cur:.2f}, gaps={gap_err}")
            continue

        # Cross-check played notes against versions.json
        ver_inst = data["versions"][ver_id]["instruments"][inst_name]
        parsed_events = []
        for sp, lp, nc in rows:
            if nc.lower() == "rest" or nc == "—":
                continue
            # Extract note names like A3, F#4, G2 (ignoring chord labels in parens)
            clean = re.sub(r"\([^)]*\)", "", nc)
            notes = re.findall(r"[A-G]#?[0-9]", clean)
            for n in notes:
                parsed_events.append((round(sp, 4), round(lp, 4), n))
        json_events = [(round(float(sp), 4), round(float(lp), 4), n) for sp, lp, n in ver_inst]
        if parsed_events != json_events:
            ok = False
            msgs.append(
                f"FAIL answer.md table {ver_id}/{inst_name} disagrees with versions.json "
                f"(table has {len(parsed_events)} notes, json has {len(json_events)})"
            )
        else:
            msgs.append(
                f"PASS answer.md table {ver_id}/{inst_name}: {len(rows)} rows, sum=48.0, 0 gaps, exact match to versions.json ({len(parsed_events)} notes)"
            )

    expected = {(v, inst) for v in ["A", "B", "C"] for inst in data["versions"][v]["instruments"]}
    missing = expected - seen
    if missing:
        ok = False
        msgs.append(f"FAIL answer.md missing tables for: {sorted(missing)}")
    return msgs, ok


def main():
    with open(VERSIONS_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    chord_tones = {k: set(v) for k, v in data["chord_tones"].items()}
    piet_events = data["piet_viola"]
    all_ok = True

    print("=== 1. TIMING & 48-PULSE COVERAGE (versions.json) ===")
    for ver_id in ["A", "B", "C"]:
        vd = data["versions"][ver_id]
        chords = vd["chords"]
        if len(chords) != 48:
            all_ok = False
            print(f"FAIL Version {ver_id}: chords length is {len(chords)}, expected 48")
        else:
            print(f"PASS Version {ver_id} ({vd['title']}): 48 pulse chords defined")

        bc_onsets = [ev[0] for ev in vd["instruments"]["bass_clarinet"]]
        if vd["knuckles"] != bc_onsets:
            all_ok = False
            print(f"FAIL Version {ver_id}: knuckles != bass_clarinet onsets")
        else:
            print(f"PASS Version {ver_id}: knuckles matches bass_clarinet onsets exactly ({len(bc_onsets)} knocks)")

        for inst, evs in vd["instruments"].items():
            if inst == "organ":
                rows, overlaps = build_chordal_timeline(evs)
            else:
                rows, overlaps = build_monophonic_timeline(evs)
            total = sum(r[1] for r in rows)
            out_of_range = [e for e in evs if e[0] < 0 or e[0] + e[1] > 48.0 + 1e-9 or e[1] <= 0]
            if abs(total - 48.0) > 1e-6 or overlaps or out_of_range:
                all_ok = False
                print(f"FAIL Version {ver_id}/{inst}: total={total}, overlaps={overlaps}, out_of_range={out_of_range}")
            else:
                rest_pulses = sum(r[1] for r in rows if r[2] == "rest" or r[2] == ["rest"])
                print(f"PASS Version {ver_id}/{inst}: sums to 48.0 pulses, 0 gaps, 0 overlaps ({len(evs)} note events, {rest_pulses:.1f} pulses rest)")

        # Check stage_ending coverage too
        se = vd["stage_ending"]
        cut = se["replace_from_pulse"]
        for inst, evs in vd["instruments"].items():
            merged = [e for e in evs if e[0] < cut] + se["instruments"].get(inst, [])
            rows, overlaps = build_chordal_timeline(merged) if inst == "organ" else build_monophonic_timeline(merged)
            total = sum(r[1] for r in rows)
            if abs(total - 48.0) > 1e-6 or overlaps:
                all_ok = False
                print(f"FAIL Version {ver_id}/{inst} stage_ending: total={total}, overlaps={overlaps}")
            else:
                print(f"PASS Version {ver_id}/{inst} stage_ending: sums to 48.0 pulses, 0 gaps, 0 overlaps")

    print("\n=== 2. NOTES AGAINST CHORDS ===")
    for ver_id in ["A", "B", "C"]:
        vd = data["versions"][ver_id]
        chords = vd["chords"]
        bad = []
        total_notes = 0
        # Check main loop and stage ending
        for mode, inst_map in [
            ("loop", vd["instruments"]),
            ("stage_ending", vd["stage_ending"]["instruments"]),
        ]:
            for inst, evs in inst_map.items():
                for sp, lp, note in evs:
                    total_notes += 1
                    pc = note_pc_name(note)
                    # Check every 0.5-pulse step covered by this note
                    steps = int(round(lp * 2))
                    for s in range(steps):
                        p_idx = int(sp + s * 0.5)
                        ch = chords[p_idx]
                        if pc not in chord_tones[ch]:
                            bad.append((mode, inst, sp, note, p_idx, ch))
        if bad:
            all_ok = False
            print(f"FAIL Version {ver_id}: {len(bad)} chord mismatches: {bad[:10]}")
        else:
            print(f"PASS Version {ver_id}: {total_notes}/{total_notes} notes belong to the named chord on every sounding pulse")

    print("\n=== 3. NOOR'S BASS CLARINET AGAINST PIET'S VIOLA (TUNE_SEVEN[3]) ===")
    # Map Piet's active note at every 0.5-pulse step 0..95
    piet_grid = [None] * 96
    for sp, lp, note in piet_events:
        for s in range(int(round(sp * 2)), int(round((sp + lp) * 2))):
            piet_grid[s] = note

    for ver_id in ["A", "B", "C"]:
        vd = data["versions"][ver_id]
        # Check both loop and stage_ending bass clarinet
        for mode, evs in [
            ("loop", vd["instruments"]["bass_clarinet"]),
            ("stage_ending", [e for e in vd["instruments"]["bass_clarinet"] if e[0] < vd["stage_ending"]["replace_from_pulse"]] + vd["stage_ending"]["instruments"]["bass_clarinet"]),
        ]:
            bc_grid = [None] * 96
            for sp, lp, note in evs:
                for s in range(int(round(sp * 2)), int(round((sp + lp) * 2))):
                    bc_grid[s] = note
            clashes = []
            intervals = Counter()
            for s in range(96):
                if bc_grid[s] is not None and piet_grid[s] is not None:
                    ic = abs(note_to_midi(bc_grid[s]) - note_to_midi(piet_grid[s])) % 12
                    intervals[IC_NAME[ic]] += 1
                    if ic in FORBIDDEN_IC:
                        clashes.append((s / 2.0, bc_grid[s], piet_grid[s], FORBIDDEN_IC[ic]))
            # Also count how many of Piet's 12 entries land where Noor is resting or newly entering together
            piet_in_gap = sum(1 for sp, _, _ in piet_events if bc_grid[int(sp * 2)] is None)
            if clashes:
                all_ok = False
                print(f"FAIL Version {ver_id} ({mode}): {len(clashes)} forbidden intervals: {clashes[:10]}")
            else:
                dist = ", ".join(f"{k}:{v}" for k, v in sorted(intervals.items()))
                print(f"PASS Version {ver_id} ({mode}): 0 seconds, 0 sevenths, 0 tritones | intervals(half-pulses): {dist} | Piet entries in Noor's rests: {piet_in_gap}/12")

    # Also check Version C's chord fit against Piet's existing viola line
    vd_c = data["versions"]["C"]
    piet_c_bad = []
    for sp, lp, note in piet_events:
        pc = note_pc_name(note)
        for p_idx in range(int(sp), int(sp + lp)):
            ch = vd_c["chords"][p_idx]
            if pc not in chord_tones[ch]:
                piet_c_bad.append((p_idx, note, ch))
    if piet_c_bad:
        print(f"NOTE Version C harmony vs Piet's existing viola: {len(piet_c_bad)} non-chord tones: {piet_c_bad}")
    else:
        print("PASS Version C harmony vs Piet's existing viola: all 12/12 viola notes belong to Version C's chords")

    print("\n=== 4. ANSWER.MD TABLE CROSS-CHECK ===")
    t_msgs, t_ok = check_answer_tables(data)
    if not t_ok:
        all_ok = False
    for m in t_msgs:
        print(m)

    print("\n=== 5. CLIPPING & LOUDNESS AGAINST LAYING-OUT-CERTAIN ===")
    ref_f32_lufs, ref_f32_pk, ref_f32_clip, ref_f32_dur = measure_audio(REF_F32, raw_f32=True)
    ref_mp3_lufs, ref_mp3_pk, ref_mp3_clip, ref_mp3_dur = measure_audio(REF_MP3, raw_f32=False)
    print(f"REF  ref_b_certain.f32        | dur={ref_f32_dur:5.1f}s | LUFS={ref_f32_lufs:6.2f} | peak={ref_f32_pk:.3f} | clipped={ref_f32_clip}")
    print(f"REF  ref_laying-out-certain.mp3 | dur={ref_mp3_dur:5.1f}s | LUFS={ref_mp3_lufs:6.2f} | peak={ref_mp3_pk:.3f} | clipped={ref_mp3_clip}")

    musical_files = [
        "mooring-A.mp3", "mooring-B.mp3", "mooring-C.mp3",
        "piece-so-far-A.mp3", "piece-so-far-B.mp3", "piece-so-far-C.mp3",
    ]
    for fname in musical_files:
        fpath = os.path.join(SKETCH_DIR, fname)
        lufs, pk, clip, dur = measure_audio(fpath, raw_f32=False)
        diff_f32 = lufs - ref_f32_lufs
        diff_mp3 = lufs - ref_mp3_lufs
        ok_clip = (clip == 0 and pk < 1.0)
        ok_loud = (abs(diff_f32) <= 2.0 and abs(diff_mp3) <= 2.0)
        if not (ok_clip and ok_loud):
            all_ok = False
        status = "PASS" if (ok_clip and ok_loud) else "FAIL"
        print(
            f"{status} {fname:22s} | dur={dur:5.1f}s | LUFS={lufs:6.2f} "
            f"(vs f32 {diff_f32:+.2f} dB, vs mp3 {diff_mp3:+.2f} dB) | "
            f"peak={pk:.3f} ({20*np.log10(max(pk,1e-9)):+.2f} dBFS) | clipped={clip}"
        )

    for fname in ["horn.mp3", "hum.mp3"]:
        fpath = os.path.join(SKETCH_DIR, fname)
        lufs, pk, clip, dur = measure_audio(fpath, raw_f32=False)
        ok_clip = (clip == 0 and pk < 1.0)
        if not ok_clip:
            all_ok = False
        status = "PASS" if ok_clip else "FAIL"
        print(
            f"{status} {fname:22s} | dur={dur:5.1f}s | LUFS={lufs:6.2f} | "
            f"peak={pk:.3f} ({20*np.log10(max(pk,1e-9)):+.2f} dBFS) | clipped={clip} (non-musical sound)"
        )

    print("\n=== SUMMARY ===")
    print("ALL CHECKS PASSED" if all_ok else "SOME CHECKS FAILED")
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
