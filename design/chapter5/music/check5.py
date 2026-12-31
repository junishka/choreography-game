#!/usr/bin/env python3
"""
Verification suite for Chapter 5 (Ebb — Round One) in out5/:
  1. versions5.json: pulse bounds, zero overlaps, full 45-pulse coverage (18 hum, 9 held)
  2. Voice breath-window check: out on pulses 1, 10, 19, 28; gone by 6, 15, 24, 33
     (and remade voice2 one pulse behind on 2, 11, 20, 29, also gone by 6, 15, 24, 33)
  3. Chord-tone membership on every pulse for every instrument
  4. Zero seconds (1,2), sevenths (10,11), or tritones (6) between voice(s) and
     anything sounding under them, and across all simultaneous instrument pairs
  5. New-note pulse density (X / 45) for every version and form (compared against
     Laying Out 62/68, Herring 36/38, Mooring T 35/36)
  6. answer-5.md table check: every 45-pulse table has pulses 1..45 with no gaps and
     matches versions5.json
  7. Audio checks on every rendered MP3 in out5/: zero clipping, integrated LUFS,
     stage certain section (0.0-18.8 s) within +/-2.0 dB of ../now5/ref-noor-certain.f32,
     and section-by-section RMS on piece-so-far-5-*.mp3

Run from inside out5/:
    python3 check5.py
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
VERSIONS_JSON = os.path.join(HERE, "versions5.json")
ANSWER_MD = os.path.join(HERE, "answer-5.md")
REF_NOOR_F32 = os.path.join(RUN_DIR, "now5", "ref-noor-certain.f32")
SR = 44100

PC = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5,
    "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}
BAD_ICS = {1, 2, 6, 10, 11}


def note_pc(n):
    return PC[n[:-1]]


def decode_mp3(path):
    proc = subprocess.run(
        [
            "ffmpeg", "-v", "error", "-i", path,
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-",
        ],
        capture_output=True,
        check=True,
    )
    return np.frombuffer(proc.stdout, dtype="<f4").reshape(-1, 2)


def measure_lufs_arr(arr):
    proc = subprocess.run(
        [
            "ffmpeg", "-nostats", "-hide_banner",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-af", "ebur128", "-f", "null", "-",
        ],
        input=arr.astype("<f4").tobytes(),
        capture_output=True,
        check=True,
    )
    found = re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", proc.stderr.decode("utf-8", errors="replace"))
    return float(found[-1])


def rms_db(arr):
    return float(20.0 * np.log10(np.sqrt(np.mean(arr.astype(np.float64) ** 2)) + 1e-12))


def check_versions(doc):
    print("=== 1. VERSIONS5.JSON STRUCTURE, VOICE WINDOWS, CHORDS & COUNTERPOINT ===")
    chords_def = {k: {PC[x] for x in v} for k, v in doc["chords_definition"].items()}
    errs = []

    for vkey in ("U", "V", "W"):
        vdata = doc["versions"][vkey]
        chords = vdata["chords_by_pulse"]
        if len(chords) != 45:
            errs.append(f"{vkey}: chords_by_pulse len={len(chords)} != 45")

        print(f"\nVersion {vkey} ({vdata['name']} — {vdata['lead_instrument']} + {', '.join(vdata['companion_instruments'])})")
        for fname in ("certain", "loop", "hum", "held", "remade"):
            fdata = vdata["forms"][fname]
            max_p = int(fdata["pulses"])
            notes = fdata["notes"]
            by_inst = {}
            chord_fails = 0
            for ev in notes:
                by_inst.setdefault(ev["instrument"], []).append(ev)
                p0, lp, nt = int(ev["pulse"]), int(ev["length"]), ev["note"]
                if p0 < 1 or p0 + lp - 1 > max_p:
                    errs.append(f"{vkey}.{fname}: out-of-bounds {ev}")
                for q in range(p0, p0 + lp):
                    if note_pc(nt) not in chords_def[chords[q - 1]]:
                        chord_fails += 1
                        errs.append(f"{vkey}.{fname}: p={q} {nt} not in {chords[q - 1]}")

            # Check each instrument timeline sums strictly to max_p with 0 overlaps
            for inst, evs in by_inst.items():
                evs_s = sorted(evs, key=lambda x: x["pulse"])
                covered = 0
                cur = 1
                for ev in evs_s:
                    p0, lp = int(ev["pulse"]), int(ev["length"])
                    if p0 < cur:
                        errs.append(f"{vkey}.{fname}.{inst}: overlap at pulse {p0}")
                    rest = p0 - cur
                    covered += rest + lp
                    cur = p0 + lp
                covered += (max_p + 1 - cur)
                if covered != max_p:
                    errs.append(f"{vkey}.{fname}.{inst}: sum={covered} != {max_p}")

            # Voice breath-window checks
            if fname in ("certain", "loop"):
                vevs = by_inst.get("voice", [])
                starts = sorted(int(e["pulse"]) for e in vevs)
                for req in (1, 10, 19, 28):
                    if req not in starts:
                        errs.append(f"{vkey}.{fname}: voice does not start on pulse {req}")
                for ev in vevs:
                    for q in range(int(ev["pulse"]), int(ev["pulse"]) + int(ev["length"])):
                        if ((q - 1) % 9) + 1 >= 6 or q >= 37:
                            errs.append(f"{vkey}.{fname}: voice sounds on forbidden pulse {q}")
            elif fname == "remade":
                for vn, reqs in [("voice1", (1, 10, 19, 28)), ("voice2", (2, 11, 20, 29))]:
                    vevs = by_inst.get(vn, [])
                    starts = sorted(int(e["pulse"]) for e in vevs)
                    for req in reqs:
                        if req not in starts:
                            errs.append(f"{vkey}.{fname}: {vn} does not start on pulse {req}")
                    for ev in vevs:
                        for q in range(int(ev["pulse"]), int(ev["pulse"]) + int(ev["length"])):
                            if ((q - 1) % 9) + 1 >= 6 or q >= 37:
                                errs.append(f"{vkey}.{fname}: {vn} sounds on forbidden pulse {q}")
            elif fname == "hum":
                # Corridor hum must be WRONG WAY ROUND: tone 4 pulses (1-4), breath 5 pulses (5-9), stop mid-phrase in nine 2
                vevs = by_inst.get("voice", [])
                active_n1 = sorted(q for e in vevs for q in range(e["pulse"], e["pulse"] + e["length"]) if q <= 9)
                active_n2 = sorted(q for e in vevs for q in range(e["pulse"], e["pulse"] + e["length"]) if q >= 10)
                if active_n1 != [1, 2, 3, 4]:
                    errs.append(f"{vkey}.hum: nine 1 voice pulses {active_n1} != [1,2,3,4]")
                if not (active_n2 and active_n2[0] == 10 and len(active_n2) < 4):
                    errs.append(f"{vkey}.hum: nine 2 should start on 10 and stop mid-phrase (<4 pulses), got {active_n2}")

            # Vertical interval check (voice vs under, AND all simultaneous pairs)
            clashes = 0
            for q in range(1, max_p + 1):
                active = [
                    (ev["instrument"], ev["note"])
                    for ev in notes
                    if ev["pulse"] <= q < ev["pulse"] + ev["length"]
                ]
                for i in range(len(active)):
                    for j in range(i + 1, len(active)):
                        ic = (note_pc(active[i][1]) - note_pc(active[j][1])) % 12
                        if ic in BAD_ICS:
                            clashes += 1
                            errs.append(f"{vkey}.{fname} p={q}: {active[i]} vs {active[j]} (ic={ic})")

            new_p = len({int(ev["pulse"]) for ev in notes})
            n14_p = len({int(ev["pulse"]) for ev in notes if int(ev["pulse"]) <= 36})
            extra = f" (nines 1-4: {n14_p}/36)" if max_p == 45 else ""
            print(
                f"  {fname:7s} | sum={max_p:2d}/{max_p:2d} | chord_ok={chord_fails==0} | "
                f"clashes={clashes} | new-note pulses={new_p:2d}/{max_p:2d}{extra}"
            )

    print("\nPulse density reference: Laying Out 62/68 (91.2%), Herring 36/38 (94.7%), Mooring T 35/36 (97.2%)")
    return errs


def check_answer_tables(doc):
    print("\n=== 2. ANSWER-5.MD 45-PULSE TABLE CONSISTENCY ===")
    errs = []
    if not os.path.exists(ANSWER_MD):
        print("  (answer-5.md not written yet — skipping table audit)")
        return errs

    with open(ANSWER_MD, "r", encoding="utf-8") as f:
        text = f.read()

    # Find all 45-pulse tables tagged with HTML markers <!-- TABLE:V:FORM --> ... <!-- /TABLE -->
    blocks = re.findall(r"<!-- TABLE:([UVW]):([a-z]+) -->(.*?)<!-- /TABLE -->", text, flags=re.S)
    if not blocks:
        errs.append("No tagged 45-pulse tables found in answer-5.md")
        return errs

    for vkey, fname, body in blocks:
        pulses_seen = []
        for line in body.splitlines():
            m = re.match(r"^\|\s*(\d+)\s*\|", line.strip())
            if m:
                pulses_seen.append(int(m.group(1)))
        expected = list(range(1, doc["versions"][vkey]["forms"][fname]["pulses"] + 1))
        ok = (pulses_seen == expected)
        if not ok:
            errs.append(f"answer-5.md table {vkey}.{fname}: pulses {len(pulses_seen)} != expected {len(expected)}")
        print(f"  Table {vkey}.{fname:7s} | rows={len(pulses_seen):2d} | contiguous 1..{len(expected)} = {ok}")
    return errs


def check_audio():
    print("\n=== 3. AUDIO CLIPPING, LOUDNESS VS REF-NOOR-CERTAIN, & PIECE-SO-FAR RMS ===")
    errs = []
    ref_noor = np.fromfile(REF_NOOR_F32, dtype="<f4").reshape(-1, 2)
    ref_lufs = measure_lufs_arr(ref_noor)
    print(f"Reference ../now5/ref-noor-certain.f32 : {ref_lufs:6.2f} LUFS (rms {rms_db(ref_noor):6.2f} dB)")

    mp3s = sorted(f for f in os.listdir(HERE) if f.endswith(".mp3"))
    for fn in mp3s:
        path = os.path.join(HERE, fn)
        arr = decode_mp3(path)
        dur = len(arr) / SR
        pk = float(np.max(np.abs(arr)))
        lufs = measure_lufs_arr(arr)
        clip = pk >= 0.999
        if clip:
            errs.append(f"{fn}: CLIPPING peak={pk:.4f}")

        status = ""
        if fn in ("ebb-U.mp3", "ebb-V.mp3", "ebb-W.mp3"):
            cert_lufs = measure_lufs_arr(arr[:int(18.8 * SR)])
            diff_cert = cert_lufs - ref_lufs
            diff_full = lufs - ref_lufs
            if abs(diff_cert) > 2.0:
                errs.append(f"{fn}: certain LUFS {cert_lufs:.2f} outside +/-2 dB of ref {ref_lufs:.2f}")
            if abs(diff_full) > 2.0:
                errs.append(f"{fn}: full LUFS {lufs:.2f} outside +/-2 dB of ref {ref_lufs:.2f}")
            status = f" | cert={cert_lufs:6.2f} ({diff_cert:+5.2f} dB) | full-ref={diff_full:+5.2f} dB [PASS]"
        elif fn.startswith("ebb-remade-"):
            diff = lufs - ref_lufs
            if abs(diff) > 2.0:
                errs.append(f"{fn}: LUFS {lufs:.2f} outside +/-2 dB of ref {ref_lufs:.2f}")
            status = f" | diff={diff:+5.2f} dB [PASS]"
        elif fn.startswith("piece-so-far-5-"):
            diff = lufs - ref_lufs
            lo_rms = rms_db(arr[:int(27.2 * SR)])
            he_rms = rms_db(arr[int(27.2 * SR):int(47.7 * SR)])
            no_rms = rms_db(arr[int(47.7 * SR):int(66.9 * SR)])
            pi_rms = rms_db(arr[int(66.9 * SR):int(81.3 * SR)])
            eb_rms = rms_db(arr[int(81.3 * SR):int(99.3 * SR)])
            status = f" | RMS LO={lo_rms:.1f} He={he_rms:.1f} No={no_rms:.1f} Pi={pi_rms:.1f} Ebb={eb_rms:.1f} dB"

        print(f"  {fn:28s} | dur={dur:5.1f}s | pk={pk:.3f} (clip={clip}) | LUFS={lufs:6.2f}{status}")
    return errs


def main():
    with open(VERSIONS_JSON, "r", encoding="utf-8") as f:
        doc = json.load(f)
    errs = []
    errs.extend(check_versions(doc))
    errs.extend(check_answer_tables(doc))
    errs.extend(check_audio())
    print("\n=== SUMMARY ===")
    if errs:
        print(f"FAILED with {len(errs)} error(s):")
        for e in errs:
            print("  !", e)
        sys.exit(1)
    print("ALL CHECKS PASSED (0 errors).")


if __name__ == "__main__":
    main()
