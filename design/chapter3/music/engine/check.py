#!/usr/bin/env python3
"""
Verification suite for Chapter Three ("Mooring, her half" — Version D, French horn)
in the Marking music engine.

Checks:
  1. Horn line note-for-note against versions.json["versions"]["D"] (pitch, start, length)
     across mooring-noor-certain, learn-mooring-noor (rate 1.0 & 0.75), mooring-certain,
     piece-so-far, and thinned remade form in mooring-noor-remade.
  2. Pulse 14 empty (zero notes AND measurable audio drop) in every Noor Mooring cue.
  3. Table-tap knuckles on the exact 24 onsets of D's line, nothing else, audible LUFS.
  4. Remade cue timing against chapter3-watched.js (counts 1..24, 2/3 rate on counts 9..17,
     returning to 1 at count 18, ending at 22.8 s + tail).
  5. Counterpoint of Noor's line against Piet's viola (loop, remade, and rendered
     mooring-certain.json): zero minor/major seconds, sevenths, or tritones.
  6. No clipping (peak < 1.0, zero clipped samples) across all renders.
  7. Loudness (integrated LUFS and True Peak) of every Chapter 3 cue and sound against
     untouched baseline laying-out-certain and herring-certain, plus sketch references.
  8. Comparison of engine mooring-noor-certain against sketch/mooring-D.mp3 from 0:58.8
     (level, bar balance, spectrum, spectrogram correlation, offset, horn attack envelope),
     following repo/score/tools/cmp.py.
  9. Before/after regression proof across 15 untouched cues (exact JSON bytes, ~1e-5 audio).
 10. Sample integrity (band.js, chapter1.js, company.js untouched; existing band-company.js
     takes byte-for-byte identical; exact pitch & duration coverage for band-horn takes).
"""

import json
import os
import re
import subprocess
import sys
import numpy as np

SR = 44100
OUT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(OUT)
REPO = os.path.join(ROOT, "repo")
BASE = os.path.join(ROOT, "base")
VERSIONS_PATH = os.path.join(REPO, "design/chapter3/music/versions.json")
SKETCH_DIR = os.path.join(REPO, "design/chapter3/music/sketch")
BAND_NOTES_PATH = os.path.join(REPO, "score/samples/band-notes.json")

NOTE_PC = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
PC_NAME = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


def note_to_midi(s):
    pc = NOTE_PC[s[0]] + (1 if len(s) > 2 and s[1] == "#" else (-1 if len(s) > 2 and s[1] == "b" else 0))
    return pc + 12 * (int(s[-1]) + 1)


def midi_to_name(m):
    return f"{PC_NAME[m % 12]}{m // 12 - 1}"


def load_f32(path):
    return np.fromfile(path, dtype="<f4").reshape(-1, 2)


def load_mp3(path):
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error",
        "-i", path, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-",
    ]
    return np.frombuffer(subprocess.check_output(cmd), dtype="<f4").reshape(-1, 2)


def measure_lufs(path, f32=True, ss=None, dur=None):
    cmd = ["ffmpeg", "-hide_banner"]
    if f32:
        cmd += ["-f", "f32le", "-ar", str(SR), "-ac", "2"]
    if ss is not None:
        cmd += ["-ss", str(ss)]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += ["-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"]
    p = subprocess.run(cmd, stderr=subprocess.PIPE, text=True, check=True)
    mi = re.findall(r"I:\s*([-\d.]+)\s*LUFS", p.stderr)
    mp = re.findall(r"Peak:\s*([-\d.]+)\s*dBFS", p.stderr)
    return (float(mi[-1]) if mi else -99.0, float(mp[-1]) if mp else -99.0)


def db(x):
    return float(20.0 * np.log10(max(float(x), 1e-12)))


fails = []


def check(cond, msg):
    tag = "PASS" if cond else "FAIL"
    print(f"  [{tag}] {msg}")
    if not cond:
        fails.append(msg)


def main():
    versions = json.load(open(VERSIONS_PATH))
    D = versions["versions"]["D"]
    loop_horn = [(int(sp), int(lp), note_to_midi(nm)) for sp, lp, nm in D["instruments"]["french_horn"]]
    cut = D["stage_ending"]["replace_from_pulse"]
    end_horn = [x for x in loop_horn if x[0] < cut] + [
        (int(sp), int(lp), note_to_midi(nm)) for sp, lp, nm in D["stage_ending"]["instruments"]["french_horn"]
    ]
    knuckles_expected = [int(x) for x in D["knuckles"]]

    # ── 1. Horn line note-for-note against versions.json ──
    print("1. HORN LINE VS versions.json (PITCH, START, LENGTH)")

    def verify_horn_pass(notes, expected, pulse_sec, start_grid, round_idx=0, label=""):
        p_off = round_idx * 48
        got = [n for n in notes if n["inst"] == "band-horn" and p_off <= n["pulse"] < p_off + 48]
        ok_n = len(got) == len(expected)
        mismatches = []
        for i, (exp, g) in enumerate(zip(expected, got)):
            sp, lp, midi = exp
            exp_p = p_off + sp
            exp_grid = start_grid + exp_p * pulse_sec
            exp_dur = lp * pulse_sec
            got_dur = g["t1"] - g["t0"]
            if g["pulse"] != exp_p or g["midi"] != midi or abs(g["grid"] - exp_grid) > 1e-3 or abs(got_dur - exp_dur) > 1e-3:
                mismatches.append((i, exp, (g["pulse"], g["midi"], round(g["grid"], 4), round(got_dur, 4))))
        check(
            ok_n and not mismatches,
            f"{label}: {len(got)}/{len(expected)} horn notes exact (pitch, start, length at {pulse_sec:.4f}s/pulse)"
            + (f" mismatches={mismatches[:3]}" if mismatches else ""),
        )

    # 1a. mooring-noor-certain (stage ending)
    j_cert = json.load(open(os.path.join(OUT, "mooring-noor-certain.json")))
    t0_cert = j_cert[0]["grid"]
    verify_horn_pass(j_cert, end_horn, 0.4, t0_cert, 0, "mooring-noor-certain (stage ending)")
    cert_insts = sorted(set(n["inst"] for n in j_cert))
    check(cert_insts == ["band-chord", "band-horn"], f"mooring-noor-certain instruments only organ+horn: {cert_insts}")

    # 1b. learn-mooring-noor-full (3 full rounds at rate 1.0)
    j_full = json.load(open(os.path.join(OUT, "learn-mooring-noor-full.json")))
    t0_full = j_full[0]["grid"]
    for r in range(3):
        verify_horn_pass(j_full, loop_horn, 0.4, t0_full, r, f"learn-mooring-noor (rate=1.0) round {r + 1}")

    # 1c. learn-mooring-noor-slow (rate 0.75, memory 0.55 -> 0.10)
    j_slow = json.load(open(os.path.join(OUT, "learn-mooring-noor-slow.json")))
    t0_slow = j_slow[0]["grid"]
    slow_ps = 0.4 / 0.75  # 0.533333... s
    slow_horn = [n for n in j_slow if n["inst"] == "band-horn"]
    loop_map = {sp: (lp, midi) for sp, lp, midi in loop_horn}
    slow_r1 = [n for n in slow_horn if n["pulse"] < 48]
    slow_r2 = [n for n in slow_horn if 48 <= n["pulse"] < 96]
    slow_bad = []
    for n in slow_horn:
        sp = n["pulse"] % 48
        if sp not in loop_map:
            slow_bad.append(("unexpected_pulse", n["pulse"]))
            continue
        lp, midi = loop_map[sp]
        exp_grid = t0_slow + n["pulse"] * slow_ps
        exp_dur = lp * slow_ps
        if n["midi"] != midi or abs(n["grid"] - exp_grid) > 1e-3 or abs((n["t1"] - n["t0"]) - exp_dur) > 1e-3:
            slow_bad.append((n["pulse"], n["midi"], midi, round(n["grid"] - exp_grid, 4), round((n["t1"] - n["t0"]) - exp_dur, 4)))
    check(not slow_bad, f"learn-mooring-noor (rate=0.75): every sounding horn note exact on 0.5333s grid ({len(slow_horn)} notes)")
    check(len(slow_r1) < 24 and len(slow_r2) == 24,
          f"learn-mooring-noor (rate=0.75) memory thinning: round 1 thinned ({len(slow_r1)}/24 at m=0.55->0.24), round 2 full ({len(slow_r2)}/24 at m=0.24->0.10)")

    # 1d. mooring-certain (2 rounds at rate 1.0 alongside Piet's viola)
    j_mc = json.load(open(os.path.join(OUT, "mooring-certain.json")))
    t0_mc = j_mc[0]["grid"]
    for r in range(2):
        verify_horn_pass(j_mc, loop_horn, 0.4, t0_mc, r, f"mooring-certain (horn+viola) round {r + 1}")

    # 1e. piece-so-far (Mooring section at end)
    j_psf = json.load(open(os.path.join(OUT, "piece-so-far.json")))
    psf_m = [n for n in j_psf if n["cue"] == "mooring-noor-certain"]
    t0_psf_m = psf_m[0]["grid"]
    verify_horn_pass(psf_m, end_horn, 0.4, t0_psf_m, 0, "piece-so-far Mooring section (stage ending)")

    # 1f. mooring-noor-remade (thinned horn + organ gone after pulse 14)
    j_rem = json.load(open(os.path.join(OUT, "mooring-noor-remade.json")))
    rem_horn = [n for n in j_rem if n["inst"] == "band-horn"]
    rem_org = [n for n in j_rem if n["inst"] == "band-chord"]
    check(len(rem_horn) < 24 and len(rem_horn) == 17, f"mooring-noor-remade horn thinner than certain ({len(rem_horn)} vs 24 notes)")
    check([n["pulse"] for n in rem_org] == [0, 6, 12], f"mooring-noor-remade organ posts only before count 8 drop: {[n['pulse'] for n in rem_org]}")

    # ── 2. Pulse 14 empty ──
    print("\n2. PULSE 14 EMPTY (NOTES & AUDIO)")
    for fname, jdata in [
        ("mooring-noor-certain", j_cert),
        ("mooring-noor-remade", j_rem),
        ("learn-mooring-noor-slow", j_slow),
        ("learn-mooring-noor-full", j_full),
        ("table-tap", json.load(open(os.path.join(OUT, "table-tap.json")))),
    ]:
        hit = [n for n in jdata if n["pulse"] % 48 == 14]
        # Also verify no note's written span crosses pulse 14 (i.e. starts < 14 and ends > 14 in pulse units)
        t0 = jdata[0]["grid"]
        ps = 0.4 / 0.75 if "slow" in fname else 0.4
        # Check note overlap at pulse 14 + 0.05 s
        cross = []
        for n in jdata:
            if n["pulse"] % 48 < 14:
                r_idx = n["pulse"] // 48
                p14_t = t0 + (r_idx * 48 + 14) * ps
                if n["t1"] > p14_t + 0.02:
                    cross.append((n["pulse"], n["inst"], round(n["t1"] - p14_t, 3)))
        check(not hit and not cross, f"{fname}: 0 notes on pulse 14 and 0 notes crossing into pulse 14")

    cert_x = load_f32(os.path.join(OUT, "mooring-noor-certain.f32"))
    bar0_rms = db(np.sqrt(np.mean(cert_x[int(t0_cert * SR):int((t0_cert + 4.8) * SR)] ** 2)))
    p14_mid_rms = db(np.sqrt(np.mean(cert_x[int((t0_cert + 5.75) * SR):int((t0_cert + 5.95) * SR)] ** 2)))
    check(p14_mid_rms < bar0_rms - 9.0, f"mooring-noor-certain audio drops {p14_mid_rms - bar0_rms:+.1f} dB inside pulse 14 (bar0={bar0_rms:.1f}, p14_mid={p14_mid_rms:.1f} dBFS)")

    # ── 3. Table-tap knuckles on the 24 onsets ──
    print("\n3. TABLE-TAP KNUCKLES ON THE 24 ONSETS")
    j_tap = json.load(open(os.path.join(OUT, "table-tap.json")))
    tap_r1 = [n for n in j_tap if n["pulse"] < 48]
    tap_pulses = [n["pulse"] for n in tap_r1]
    tap_insts = sorted(set(n["inst"] for n in j_tap))
    check(tap_insts == ["knuckle"], f"table-tap plays ONLY knuckle (no organ/horn/marimba): {tap_insts}")
    check(tap_pulses == knuckles_expected, f"table-tap exact 24 onsets match versions.json knuckles: {len(tap_pulses)}/24")
    tap_lufs, tap_pk = measure_lufs(os.path.join(OUT, "table-tap.f32"), f32=True, ss=0.0, dur=19.2)
    check(tap_lufs > -32.0, f"table-tap clearly audible at {tap_lufs:.1f} LUFS (TruePeak {tap_pk:.1f} dBFS; was ~-47 LUFS)")

    # ── 4. Remade cue times against chapter3-watched.js ──
    print("\n4. MOORING-NOOR-REMADE TIMING VS chapter3-watched.js")
    # chapter3-watched.js: rate = (c >= 9 && c < 18) ? 2/3 : 1, SUNG3 = 0.8 s/count (0.4 s/pulse)
    # Count c (1..24) starts at pulse (c-1)*2.
    def dance_time_for_pulse(p):
        t = 0.0
        for i in range(p):
            c = 1 + i // 2
            rate = (2.0 / 3.0) if (9 <= c < 18) else 1.0
            t += 0.4 / rate
        return t

    t0_rem = j_rem[0]["grid"]
    max_err_ms = 0.0
    rem_dur_errs = []
    # Expected remade pulse lengths from score.js MOORING_REMADE + MOORING_REMADE_END
    rem_lens = {
        0: 3, 3: 2, 6: 3, 9: 2,
        12: 2, 15: 3, 18: 2, 21: 2,
        24: 3, 28: 2, 30: 2, 33: 3,
        36: 3, 40: 2, 42: 2, 45: 1, 46: 2,
    }
    for n in rem_horn:
        p = n["pulse"]
        exp_t = t0_rem + dance_time_for_pulse(p)
        err_ms = abs(n["grid"] - exp_t) * 1000.0
        max_err_ms = max(max_err_ms, err_ms)
        exp_dur = dance_time_for_pulse(p + rem_lens[p]) - dance_time_for_pulse(p)
        got_dur = n["t1"] - n["t0"]
        if abs(got_dur - exp_dur) > 1e-3:
            rem_dur_errs.append((p, round(got_dur, 4), round(exp_dur, 4)))
    total_dance_sec = dance_time_for_pulse(48)
    last_rem = rem_horn[-1]
    last_end_rel = (last_rem["grid"] - t0_rem) + (last_rem["t1"] - last_rem["t0"])
    rem_x = load_f32(os.path.join(OUT, "mooring-noor-remade.f32"))
    tail_end_rms = db(np.sqrt(np.mean(rem_x[int(27.5 * SR):int(29.5 * SR)] ** 2)))
    check(max_err_ms < 0.5 and not rem_dur_errs,
          f"all 17 remade horn notes align to dance clock within {max_err_ms:.3f} ms (0 duration mismatches across tempo transitions)")
    check(abs(total_dance_sec - 22.8) < 1e-6 and abs(last_end_rel - 22.8) < 1e-3,
          f"remade phrase ends with dance at {last_end_rel:.3f} s (dance={total_dance_sec:.3f} s; counts 9..17 = 6.4..17.2 s at 2/3 speed)")
    check(tail_end_rms < -75.0, f"remade cue reaches silence after room tail (27.5..29.5s = {tail_end_rms:.1f} dBFS)")

    # ── 5. Noor's line against Piet's viola ──
    print("\n5. NOOR (HORN) AGAINST PIET (VIOLA) COUNTERPOINT")
    # Piet's unchanged TUNE_SEVEN[3]: 4 bars x 3 notes x 4 pulses
    piet_bars = [
        [(72, 4), (74, 4), (76, 4)],
        [(76, 4), (72, 4), (69, 4)],
        [(74, 4), (78, 4), (76, 4)],
        [(74, 4), (76, 4), (79, 4)],
    ]
    piet_at = {}
    for b, row in enumerate(piet_bars):
        p = b * 12
        for m, d in row:
            for k in range(d):
                piet_at[p + k] = m
            p += d

    def check_counterpoint(events, label):
        clashes = []
        for sp, lp, m in events:
            for k in range(lp):
                p = sp + k
                pm = piet_at[p]
                iv = abs(pm - m) % 12
                if iv in (1, 2, 6, 10, 11):
                    clashes.append((p, midi_to_name(m), midi_to_name(pm), iv))
        check(not clashes, f"{label}: {len(clashes)} seconds/sevenths/tritones against Piet's viola" + (f" {clashes}" if clashes else ""))

    check_counterpoint(loop_horn, "Loop horn (TUNE_SEVEN[2]) vs Piet")
    check_counterpoint(end_horn, "Stage-ending horn (MOORING_END) vs Piet")
    rem_events = [(n["pulse"], rem_lens[n["pulse"]], n["midi"]) for n in rem_horn]
    check_counterpoint(rem_events, "Remade horn (MOORING_REMADE_END) vs Piet")

    # Direct check on rendered mooring-certain.json
    mc_horn = [n for n in j_mc if n["inst"] == "band-horn" and n["pulse"] < 48]
    mc_viola = [n for n in j_mc if n["inst"] == "band-viola" and n["pulse"] < 48]
    mc_clashes = []
    for hn in mc_horn:
        for vn in mc_viola:
            if min(hn["t1"], vn["t1"]) - max(hn["t0"], vn["t0"]) > 0.05:
                iv = abs(vn["midi"] - hn["midi"]) % 12
                if iv in (1, 2, 6, 10, 11):
                    mc_clashes.append((hn["pulse"], vn["pulse"], midi_to_name(hn["midi"]), midi_to_name(vn["midi"]), iv))
    check(len(mc_viola) == 12 and not mc_clashes,
          f"rendered mooring-certain.json (round 1): {len(mc_horn)} horn + {len(mc_viola)} viola notes, {len(mc_clashes)} clashes")

    # ── 6. No clipping ──
    print("\n6. NO CLIPPING ACROSS ALL RECORDINGS")
    all_recs = [
        "mooring-noor-certain",
        "mooring-noor-remade",
        "learn-mooring-noor-slow",
        "learn-mooring-noor-full",
        "table-tap",
        "mooring-certain",
        "ship-horn",
        "hum",
        "piece-so-far",
    ]
    for name in all_recs:
        x = load_f32(os.path.join(OUT, f"{name}.f32"))
        pk = float(np.max(np.abs(x)))
        clipped = int(np.sum(np.abs(x) >= 1.0))
        check(pk < 0.98 and clipped == 0, f"{name:26s} peak={pk:.4f} ({db(pk):+5.1f} dBFS) clipped={clipped}")

    # ── 7. Loudness against laying-out-certain and herring-certain ──
    print("\n7. LOUDNESS (LUFS) VS LAYING OUT & HERRING BASELINE")
    lay_i, lay_p = measure_lufs(os.path.join(OUT, "before_stage_restored.f32"), f32=True)
    her_i, her_p = measure_lufs(os.path.join(OUT, "before_six_herring-certain.f32"), f32=True)
    print(f"  ref   laying-out-certain (today) : {lay_i:6.1f} LUFS  (TruePeak {lay_p:5.1f} dBFS)")
    print(f"  ref   herring-certain    (today) : {her_i:6.1f} LUFS  (TruePeak {her_p:5.1f} dBFS)")
    ref_mid = 0.5 * (lay_i + her_i)

    cue_windows = [
        ("mooring-noor-certain", 0.5, 21.6, 2.0),
        ("mooring-noor-remade", 0.5, 25.0, 2.0),
        ("learn-mooring-noor-slow", None, None, 2.0),
        ("learn-mooring-noor-full", None, None, 2.0),
        ("mooring-certain", None, None, 2.0),
        ("piece-so-far", None, None, 2.0),
        ("table-tap", 0.0, 19.2, None),
        ("ship-horn", None, None, None),
        ("hum", None, None, None),
    ]
    for name, ss, dur, tol in cue_windows:
        i, pk = measure_lufs(os.path.join(OUT, f"{name}.f32"), f32=True, ss=ss, dur=dur)
        diff = i - ref_mid
        if tol is not None:
            check(abs(diff) <= tol, f"{name:26s}: {i:6.1f} LUFS ({diff:+4.1f} LU vs Ch1/Ch2 avg {ref_mid:.1f}, TruePeak {pk:5.1f} dBFS)")
        else:
            print(f"  info  {name:26s}: {i:6.1f} LUFS ({diff:+4.1f} LU vs Ch1/Ch2 avg, TruePeak {pk:5.1f} dBFS)")

    sh_sk_i, _ = measure_lufs(os.path.join(SKETCH_DIR, "horn.mp3"), f32=False)
    hu_sk_i, _ = measure_lufs(os.path.join(SKETCH_DIR, "hum.mp3"), f32=False)
    sh_i, _ = measure_lufs(os.path.join(OUT, "ship-horn.f32"), f32=True)
    hu_i, _ = measure_lufs(os.path.join(OUT, "hum.f32"), f32=True)
    check(abs(sh_i - sh_sk_i) <= 2.0, f"ship-horn vs sketch/horn.mp3: engine={sh_i:.1f} vs sketch={sh_sk_i:.1f} LUFS ({sh_i - sh_sk_i:+.1f} LU)")
    check(abs(hu_i - hu_sk_i) <= 2.0, f"hum vs sketch/hum.mp3      : engine={hu_i:.1f} vs sketch={hu_sk_i:.1f} LUFS ({hu_i - hu_sk_i:+.1f} LU)")

    # ── 8. Engine mooring-noor-certain vs sketch/mooring-D.mp3 from 0:58.8 (cmp.py style) ──
    print("\n8. ENGINE mooring-noor-certain VS sketch/mooring-D.mp3 (FROM 0:58.8)")
    sk_full = load_mp3(os.path.join(SKETCH_DIR, "mooring-D.mp3"))
    sk_seg = sk_full[int(58.8 * SR):int((58.8 + 21.6) * SR)]
    eng_seg = cert_x[int(t0_cert * SR):int((t0_cert + 21.6) * SR)]
    n = min(len(sk_seg), len(eng_seg))
    sk_seg, eng_seg = sk_seg[:n], eng_seg[:n]

    def spec_bands(x):
        m = x.mean(axis=1)
        q = np.abs(np.fft.rfft(m)) ** 2
        f = np.fft.rfftfreq(len(m), 1.0 / SR)
        tot = q.sum() + 1e-18
        return [100.0 * q[(f >= a) & (f < b)].sum() / tot for a, b in ((20, 500), (500, 1500), (1500, 9000))]

    def cmp_line(label, x):
        m = x.mean(axis=1)
        bars = [db(np.sqrt(np.mean(m[int(i * 4.8 * SR):int((i + 1) * 4.8 * SR)] ** 2))) for i in range(4)]
        rel = " ".join(f"{q - bars[0]:+5.1f}" for q in bars)
        sb = spec_bands(x[:int(19.2 * SR)])
        rms = db(np.sqrt(np.mean(m[:int(19.2 * SR)] ** 2)))
        pk = float(np.max(np.abs(x)))
        print(f"  {label:7s} bars rel. bar0: [{rel}] | <500 500-1500 >1500: {sb[0]:4.1f}% {sb[1]:4.1f}% {sb[2]:4.1f}% | rms {rms:5.1f} peak {pk:.3f}")
        return bars, sb, rms

    sk_bars, sk_sb, sk_rms = cmp_line("sketch", sk_seg)
    en_bars, en_sb, en_rms = cmp_line("engine", eng_seg)

    # Spectrogram correlation (matching tools/cmp.py)
    a = sk_seg[:int(19.2 * SR)].mean(axis=1)
    b = eng_seg[:int(19.2 * SR)].mean(axis=1)

    def sp_mat(x):
        w = 4096
        k = len(x) // 1024 - 4
        win = np.hanning(w)
        return np.array([np.abs(np.fft.rfft(x[i * 1024:i * 1024 + w] * win))[:900] for i in range(k)])

    A, B = sp_mat(a), sp_mat(b)
    lin_corr = float(np.corrcoef(A.ravel(), B.ravel())[0, 1])
    log_corr = float(np.corrcoef(np.log10(A + 1e-4).ravel(), np.log10(B + 1e-4).ravel())[0, 1])
    nfft = 1 << 20
    xc = np.fft.irfft(np.fft.rfft(a, nfft) * np.conj(np.fft.rfft(b, nfft)))
    i_pos, i_neg = int(np.argmax(xc[:4000])), int(np.argmax(xc[-4000:]))
    off_ms = 1000.0 * (i_pos if xc[i_pos] > xc[-4000 + i_neg] else i_neg - 4000) / SR
    wf_corr = float(xc.max() / (np.sqrt(np.sum(a ** 2) * np.sum(b ** 2)) + 1e-18))
    # Cross-correlation offset on isolated horn note (pulse 15 C4, 6.0..6.8s)
    h_sk = sk_seg[int(6.0 * SR):int(6.8 * SR)].mean(axis=1)
    h_en = eng_seg[int(6.0 * SR):int(6.8 * SR)].mean(axis=1)
    # 10%->90% attack rise time on pulse 15 (C4 horn solo)
    def rise_ms(sig):
        w = int(0.01 * SR)
        env = np.array([np.sqrt(np.mean(sig[i:i + w] ** 2)) for i in range(0, int(0.35 * SR), w // 2)])
        pk = float(np.max(env)) + 1e-12
        i10 = next((i for i, v in enumerate(env) if v >= 0.10 * pk), 0)
        i90 = next((i for i, v in enumerate(env) if v >= 0.90 * pk), len(env) - 1)
        return i10 * 5.0, i90 * 5.0, (i90 - i10) * 5.0

    sk_10, sk_90, sk_r = rise_ms(h_sk)
    en_10, en_90, en_r = rise_ms(h_en)
    print(f"  spectrogram correlation: linear={lin_corr:.3f}  log={log_corr:.3f} | offset {off_ms:+.1f} ms  waveform corr {wf_corr:.2f}")
    print(f"  horn attack (pulse 15 C4 solo): sketch 10%@{sk_10:.0f}ms 90%@{sk_90:.0f}ms (rise {sk_r:.0f}ms) | engine 10%@{en_10:.0f}ms 90%@{en_90:.0f}ms (rise {en_r:.0f}ms)")
    # Compare attack shape shifted by onset difference
    shift = int(max(0, en_10 - sk_10) / 1000.0 * SR)
    h_en_al = eng_seg[int(6.0 * SR) + shift:int(6.8 * SR) + shift].mean(axis=1)
    bins = [0, 20, 40, 60, 80, 100, 120, 140]
    sk_atk = [round(float(np.sqrt(np.mean(h_sk[int(bins[i]*SR/1000):int(bins[i+1]*SR/1000)]**2)) / (np.max(np.abs(h_sk))+1e-12)), 2) for i in range(len(bins)-1)]
    en_atk = [round(float(np.sqrt(np.mean(h_en_al[int(bins[i]*SR/1000):int(bins[i+1]*SR/1000)]**2)) / (np.max(np.abs(h_en_al))+1e-12)), 2) for i in range(len(bins)-1)]
    print(f"  horn attack 20ms bins (aligned): sketch={sk_atk}  engine={en_atk}")

    check(lin_corr >= 0.85 and log_corr >= 0.90, f"spectrogram correlation vs sketch high (lin={lin_corr:.3f}, log={log_corr:.3f})")
    check(max(abs(en_sb[i] - sk_sb[i]) for i in range(3)) < 3.0,
          f"spectral energy bands match sketch within {max(abs(en_sb[i] - sk_sb[i]) for i in range(3)):.1f}%")
    check(abs(en_r - sk_r) <= 25.0, f"horn attack rise time matches sketch ({en_r:.0f}ms vs {sk_r:.0f}ms)")

    # ── 9. Before / after regression proof ──
    print("\n9. BEFORE / AFTER REGRESSION PROOF (19 UNTOUCHED CUES)")
    reg_jobs = [
        "b_sketch", "stage_restored", "stage_remade", "stage_marked-tram",
        "six_herring-certain", "six_herring-remade", "six_learn-herring",
        "six_shoal", "six_count-lost", "top_herring", "top_herring-waits",
        "six_ebb-certain", "six_holding-certain",
        "six_mooring-piet-certain", "six_reeds-certain",
        "six_exercise-book", "six_ebb-hum", "six_table-keys", "six_short-count",
    ]
    for j in reg_jobs:
        bj = open(os.path.join(OUT, f"before_{j}.json"), "rb").read()
        aj = open(os.path.join(OUT, f"after_{j}.json"), "rb").read()
        ba = np.fromfile(os.path.join(OUT, f"before_{j}.f32"), dtype="<f4")
        aa = np.fromfile(os.path.join(OUT, f"after_{j}.f32"), dtype="<f4")
        md = float(np.max(np.abs(ba - aa))) if len(ba) == len(aa) else 999.0
        b_rms = db(np.sqrt(np.mean(ba ** 2)))
        a_rms = db(np.sqrt(np.mean(aa ** 2)))
        check(bj == aj and md < 1e-4, f"{j:26s} json_exact={bj == aj} max_audio_diff={md:.2e} rms={b_rms:6.2f}/{a_rms:6.2f} dBFS")

    # ── 10. Sample integrity and band-horn take coverage ──
    print("\n10. SAMPLE INTEGRITY & BAND-HORN TAKE COVERAGE")
    for sf in ["band.js", "chapter1.js", "company.js"]:
        b_bytes = open(os.path.join(BASE, "score/samples", sf), "rb").read()
        r_bytes = open(os.path.join(REPO, "score/samples", sf), "rb").read()
        check(b_bytes == r_bytes, f"samples/{sf:14s} byte-for-byte identical ({len(r_bytes):,} bytes)")

    def parse_js_obj(path):
        txt = open(path).read()
        return json.loads(txt[txt.index("{"):txt.rindex("}") + 1])

    base_bc = parse_js_obj(os.path.join(BASE, "score/samples/band-company.js"))
    repo_bc = parse_js_obj(os.path.join(REPO, "score/samples/band-company.js"))
    base_total = sum(len(takes) for by_midi in base_bc.values() for takes in by_midi.values())
    existing_same = True
    for slot, by_midi in base_bc.items():
        if slot not in repo_bc:
            existing_same = False
            break
        for ms, takes in by_midi.items():
            rt = repo_bc[slot].get(ms, [])
            if len(rt) < len(takes) or rt[:len(takes)] != takes:
                existing_same = False
                break
    added_horn = []
    added_chord = []
    added_other = []
    for slot, by_midi in repo_bc.items():
        b_slot = base_bc.get(slot, {})
        for ms, takes in by_midi.items():
            prev_n = len(b_slot.get(ms, []))
            for t in takes[prev_n:]:
                item = (int(ms), t["dur"], bool(t.get("fade")))
                if slot == "band-horn+":
                    added_horn.append(item)
                elif slot == "band-chord+":
                    added_chord.append(item)
                else:
                    added_other.append((slot, item))
    added_total = len(added_horn) + len(added_chord) + len(added_other)
    base_sz = os.path.getsize(os.path.join(BASE, "score/samples/band-company.js"))
    repo_sz = os.path.getsize(os.path.join(REPO, "score/samples/band-company.js"))
    check(existing_same, f"band-company.js: all {base_total} pre-existing takes across {len(base_bc)} slots byte-for-byte identical")
    check(
        not added_other and len(added_horn) > 0,
        f"band-company.js additions: +{added_total} takes ({len(added_horn)} band-horn across {len(set(m for m, _, _ in added_horn))} pitches + {len(added_chord)} band-chord), +{repo_sz - base_sz:,} bytes ({base_sz:,} -> {repo_sz:,} B)",
    )

    # Verify every band-horn note across all cues finds an exact-pitch take with dur >= note_dur - 0.03
    bad_takes = []
    for cname, jdata in [
        ("mooring-noor-certain", j_cert),
        ("mooring-noor-remade", j_rem),
        ("learn-mooring-noor-slow", j_slow),
        ("learn-mooring-noor-full", j_full),
        ("mooring-certain", j_mc),
    ]:
        for n in jdata:
            if n["inst"] != "band-horn":
                continue
            nd = n["t1"] - n["t0"]
            same_p = [td for tm, td, tf in added_horn if tm == n["midi"]]
            if not same_p or not any(abs(td - nd) < 0.04 or td >= nd - 0.03 for td in same_p):
                bad_takes.append((cname, n["pulse"], n["midi"], round(nd, 3)))
    check(not bad_takes, "every band-horn note in all cues matches exact-pitch take (no pitch shift, no cut-short notes)")

    # ── Summary ──
    print("\n" + "=" * 68)
    if fails:
        print(f"RESULT: {len(fails)} FAILURE(S):")
        for f in fails:
            print("  -", f)
        sys.exit(1)
    else:
        print("RESULT: ALL CHECKS PASSED (0 failures)")


if __name__ == "__main__":
    main()
