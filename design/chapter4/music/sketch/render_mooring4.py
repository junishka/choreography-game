#!/usr/bin/env python3
"""
Renders all Chapter 4 (Mooring, Piet's half — Round One) musical sketches strictly
from ../versions.json using pure numpy/scipy + ffmpeg and relative paths to repo/ and now4/.

Files read (relative to out4/sketch/):
  - ../versions.json
  - ../../repo/design/gemini-music/sketch/render_laying_out_v2.py (via instruments4.py)
  - ../../now4/ref-from-the-top-to-the-end-of-her-half.f32

Files written (inside out4/sketch/):
  - mooring-piet-P.mp3, -Q.mp3, -R.mp3
      0:00  his half alone as on the stage, with its ending (no foot, empty hand)
      0:20  the same with Noor: her bare foot, the horn, and the wrist ending
      0:40  twice round without a break (72 pulses, 28.8 s), as in learning rounds
      1:12  pulses 1 to 12 at learning speed (rate = 0.75, 6.4 s)
  - mooring-piet-remade-P.mp3, -Q.mp3, -R.mp3
      remade variation as on stage (falling rope at pulse 1, its own tune,
      pulses 1-28 at rate=1, pulses 29-36 at rate=2/3 = 4.8 s, empty hand)
  - piece-so-far-4-P.mp3, -Q.mp3, -R.mp3
      now4/ref-from-the-top-to-the-end-of-her-half.f32 verbatim through pulse 170
      (66.8956 s), followed straight on without a break by Piet's half (with Noor's
      foot, horn, and wrist ending) at matching room and level.

Run from inside out4/sketch/:
    python3 render_mooring4.py          # renders P, Q, and R
    python3 render_mooring4.py P        # renders only version P
"""

import json
import os
import re
import subprocess
import sys

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import instruments4 as I  # noqa: E402

K = I.K
SR = K.SR
VERSIONS_PATH = os.path.abspath(os.path.join(HERE, "..", "versions.json"))
REF_TOP_F32 = os.path.abspath(
    os.path.join(HERE, "..", "..", "now4", "ref-from-the-top-to-the-end-of-her-half.f32")
)
REF_TOP_F32 = os.environ.get("REF_TOP_F32", REF_TOP_F32)  # added from the Mac: the 25 MB render is not filed; make it with ../jobs-what-plays-now.json and name it here
# Exact end of Noor's final E4 (pulse 168 + 2 pulses = pulse 170) in ref-from-the-top:
TOP_JOIN_SEC = 66.89560399636695
# Target loudness matching now4/ref-noor-certain (-21.00 LUFS) and ref-from-the-top Noor RMS (-22.64 dB):
TARGET_LUFS = -20.8
TARGET_SECTION_RMS_DB = -22.6


def measure_lufs(mix):
    proc = subprocess.run(
        [
            "ffmpeg", "-nostats", "-hide_banner",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-af", "ebur128", "-f", "null", "-",
        ],
        input=mix.astype("<f4").tobytes(),
        capture_output=True,
        check=True,
    )
    found = re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", proc.stderr.decode("utf-8", errors="replace"))
    return float(found[-1])


def rms_db(arr):
    return float(20.0 * np.log10(np.sqrt(np.mean(arr ** 2)) + 1e-12))


def pulse_to_sec(p, base_pulse_sec=0.4, slow_from=None, slow_rate=1.0):
    """Maps 1-based pulse position (float allowed) to seconds from form start."""
    if slow_from is None or p <= slow_from:
        return (p - 1.0) * base_pulse_sec
    pre = (slow_from - 1.0) * base_pulse_sec
    post = (p - slow_from) * (base_pulse_sec / slow_rate)
    return pre + post


def render_form_events(place, form_data, start_offset_sec, base_pulse_sec=0.4,
                       max_pulse=36, is_lead_viola=True, rng_seed=4200, pattern_mode=False):
    """Places all notes, bare feet, and falling ropes from a form dict in versions.json."""
    rng = np.random.default_rng(rng_seed)
    slow_from = form_data.get("slow_from_pulse")
    slow_rate = float(form_data.get("slow_rate", 1.0))
    stage_ending = bool(form_data.get("stage_ending", False))

    # Place bare foot impacts (1-based pulses) — loud enough to cut crisply over the full band
    for idx, fp in enumerate(form_data.get("foot_pulses", [])):
        if fp > max_pulse:
            continue
        t_sec = start_offset_sec + pulse_to_sec(fp, base_pulse_sec, slow_from, slow_rate)
        # Slightly stronger landing on pulse 25 (the central meeting!)
        lvl = 1.18 if fp == 25 else 1.00
        sig = I.synth_bare_foot(rng, level=lvl, variation=float(rng.uniform(-0.8, 0.8)))
        place(sig, t_sec, gain=0.84, pan=+0.15, ws=0.30)

    # Place falling rope impacts (remade forms — naturally softer & duller than bare foot)
    for rp in form_data.get("rope_pulses", []):
        if rp > max_pulse:
            continue
        t_sec = start_offset_sec + pulse_to_sec(rp, base_pulse_sec, slow_from, slow_rate)
        sig = I.synth_falling_rope(rng, level=1.0, variation=float(rng.uniform(-0.8, 0.8)))
        place(sig, t_sec, gain=0.78, pan=-0.16, ws=0.28)

    # Group notes by instrument so prev_freq tracks melodic voice-leading cleanly
    by_inst = {}
    for ev in form_data["notes"]:
        if ev["pulse"] > max_pulse:
            continue
        by_inst.setdefault(ev["instrument"], []).append(ev)

    for inst, evs in by_inst.items():
        evs_sorted = sorted(evs, key=lambda x: x["pulse"])
        prev_f = None
        for ev in evs_sorted:
            p = float(ev["pulse"])
            length = float(ev["length"])
            # Clip note duration if truncated (e.g. pulses 1..12 slow preview)
            end_p = min(p + length, max_pulse + 1.0)
            t0 = start_offset_sec + pulse_to_sec(p, base_pulse_sec, slow_from, slow_rate)
            t1 = start_offset_sec + pulse_to_sec(end_p, base_pulse_sec, slow_from, slow_rate)
            dur = max(t1 - t0, 0.12)
            vel = float(ev.get("loudness", 0.92))
            fade_out = bool(ev.get("fade_out", False)) and stage_ending and (end_p >= 36.99)
            freq = K.note_to_freq(ev["note"])

            if inst == "viola":
                play_dur = max(dur, 1.55) if fade_out else dur
                sig = I.synth_viola_remade_note(
                    freq, play_dur, vel=vel, prev_freq=prev_f, fade_out=fade_out, rng=rng
                )
                if is_lead_viola:
                    place(sig, t0, gain=1.05, pan=-0.14, ws=0.36)
                else:
                    # Hushed companion viola in Version R
                    place(sig, t0, gain=0.82, pan=+0.24, ws=0.44)
            elif inst == "chime_bars":
                if pattern_mode:
                    sig = I.synth_chime_bar_note(freq, dur, vel=vel, damped=True, rng=rng)
                    place(sig, t0, gain=0.74, pan=+0.26, ws=0.38)
                else:
                    sig = I.synth_chime_bar_note(freq, dur, vel=vel, damped=False, rng=rng)
                    place(sig, t0, gain=0.78, pan=+0.26, ws=0.36)
            elif inst == "pizz_cello":
                if pattern_mode:
                    sig = I.synth_pizz_cello_note(freq, dur, vel=vel, damped=True, rng=rng)
                    place(sig, t0, gain=1.14, pan=+0.18, ws=0.28)
                else:
                    sig = I.synth_pizz_cello_note(freq, dur, vel=vel, damped=False, rng=rng)
                    place(sig, t0, gain=1.18, pan=+0.18, ws=0.28)
            elif inst == "guitar":
                # Treble fingerpicked melody damps cleanly between fretted notes (except stage ending ring!)
                sig = I.synth_guitar_note(freq, dur, vel=vel, damped=(not fade_out), pluck_pos=0.22, rng=rng)
                place(sig, t0, gain=1.18, pan=-0.14, ws=0.30)
            elif inst == "guitar_bass":
                # Open thumb bass strings ring gently through each harmonic pair, damping cleanly before chord change
                sig = I.synth_guitar_note(freq, dur, vel=vel, damped=(dur <= 0.45), pluck_pos=0.26, rng=rng)
                place(sig, t0, gain=0.94, pan=-0.06, ws=0.26)
            elif inst == "horn":
                play_dur = max(dur, 1.65) if fade_out else dur
                sig = I.synth_horn_note(
                    freq, play_dur, vel=vel, prev_freq=prev_f, fade_out=fade_out, rng=rng
                )
                place(sig, t0, gain=0.88, pan=+0.22, ws=0.40)
            else:
                raise ValueError(f"Unknown instrument in versions.json: {inst}")
            prev_f = freq


def apply_room_and_eq(dry, wet, ir_l, ir_r, rev_gain=0.74):
    n_samp = len(dry)
    rev_l = signal.fftconvolve(wet[:, 0], ir_l, mode="full")[:n_samp]
    rev_r = signal.fftconvolve(wet[:, 1], ir_r, mode="full")[:n_samp]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])
    mix = dry + rev_gain * reverb
    mix[:, 0] = K.butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = K.butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = K.high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = K.high_shelf(mix[:, 1], 1600.0, 0.9)
    return mix


def export_mp3(mix, filename, target_lufs=TARGET_LUFS, normalize=True):
    n_samp = len(mix)
    fi = min(int(0.008 * SR), n_samp // 10)
    fo = min(int(0.28 * SR), n_samp // 4)
    out = mix.copy()
    if fi > 1:
        out[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    if fo > 1:
        out[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    if normalize:
        cur = measure_lufs(out)
        out *= 10.0 ** ((target_lufs - cur) / 20.0)

    peak = float(np.max(np.abs(out)))
    max_pk = 10.0 ** (-1.2 / 20.0)
    if peak > max_pk:
        out *= max_pk / peak

    out_path = os.path.join(HERE, filename)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-c:a", "libmp3lame", "-b:a", "192k", out_path,
        ],
        input=out.astype("<f4").tobytes(),
        check=True,
    )
    final_lufs = measure_lufs(out)
    final_pk = float(np.max(np.abs(out)))
    print(
        f"Wrote {filename:28s} | dur={n_samp/SR:5.1f}s | LUFS={final_lufs:6.2f} | "
        f"peak={final_pk:.3f} ({20*np.log10(max(final_pk,1e-9)):6.2f} dBFS)"
    )
    return out


def render_version(vkey, data, ir_l, ir_r, ref_top, parts=("main", "remade", "piece")):
    v = data["versions"][vkey]
    forms = v["forms"]
    pulse_sec = float(data["pulse_sec"])
    learn_rate = float(data["learn_rate"])
    is_lead_viola = (v["lead_instrument"] == "viola")
    seed_base = {"P": 4300, "Q": 4400, "R": 4500, "S": 4600, "T": 4700}[vkey]
    pattern_mode = (vkey in ("S", "T"))

    # 1. Main comparison sketch: mooring-piet-{P,Q,R,S,T}.mp3
    if "main" in parts:
        total_main = 81.5
        n_main = int(np.ceil(total_main * SR))
        dry = np.zeros((n_main, 2), dtype=np.float64)
        wet = np.zeros((n_main, 2), dtype=np.float64)

        def place_main(x, start_sec, gain=1.0, pan=0.0, ws=0.34):
            K.add_mono_to_stereo(dry, x, start_sec, pan=pan, gain=gain)
            K.add_mono_to_stereo(wet, x, start_sec, pan=pan, gain=gain * ws)

        render_form_events(place_main, forms["alone"], 0.0, pulse_sec, 36, is_lead_viola, seed_base + 1, pattern_mode)
        render_form_events(place_main, forms["together_wrist"], 20.0, pulse_sec, 36, is_lead_viola, seed_base + 2, pattern_mode)
        render_form_events(place_main, forms["loop"], 40.0, pulse_sec, 36, is_lead_viola, seed_base + 3, pattern_mode)
        render_form_events(place_main, forms["loop"], 40.0 + 36 * pulse_sec, pulse_sec, 36, is_lead_viola, seed_base + 4, pattern_mode)
        render_form_events(place_main, forms["loop"], 72.0, pulse_sec / learn_rate, 12, is_lead_viola, seed_base + 5, pattern_mode)

        mix_main = apply_room_and_eq(dry, wet, ir_l, ir_r)
        export_mp3(mix_main, f"mooring-piet-{vkey}.mp3", target_lufs=TARGET_LUFS, normalize=True)

    # 2. Remade sketch: mooring-piet-remade-{P,Q,R,S,T}.mp3
    if "remade" in parts:
        total_rem = 19.5
        n_rem = int(np.ceil(total_rem * SR))
        dry_r = np.zeros((n_rem, 2), dtype=np.float64)
        wet_r = np.zeros((n_rem, 2), dtype=np.float64)

        def place_rem(x, start_sec, gain=1.0, pan=0.0, ws=0.34):
            K.add_mono_to_stereo(dry_r, x, start_sec, pan=pan, gain=gain)
            K.add_mono_to_stereo(wet_r, x, start_sec, pan=pan, gain=gain * ws)

        render_form_events(place_rem, forms["remade"], 0.0, pulse_sec, 36, is_lead_viola, seed_base + 6, pattern_mode)
        mix_rem = apply_room_and_eq(dry_r, wet_r, ir_l, ir_r)
        export_mp3(mix_rem, f"mooring-piet-remade-{vkey}.mp3", target_lufs=TARGET_LUFS, normalize=True)

    # 3. Piece so far: piece-so-far-4-{P,Q,R,S,T}.mp3
    if "piece" in parts:
        piet_dur = 19.0
        n_piet = int(np.ceil(piet_dur * SR))
        dry_p = np.zeros((n_piet, 2), dtype=np.float64)
        wet_p = np.zeros((n_piet, 2), dtype=np.float64)

        def place_p(x, start_sec, gain=1.0, pan=0.0, ws=0.34):
            K.add_mono_to_stereo(dry_p, x, start_sec, pan=pan, gain=gain)
            K.add_mono_to_stereo(wet_p, x, start_sec, pan=pan, gain=gain * ws)

        render_form_events(place_p, forms["together_wrist"], 0.0, pulse_sec, 36, is_lead_viola, seed_base + 7, pattern_mode)
        mix_piet = apply_room_and_eq(dry_p, wet_p, ir_l, ir_r)
        cur_rms = rms_db(mix_piet[:int(14.4 * SR)])
        mix_piet *= 10.0 ** ((TARGET_SECTION_RMS_DB - cur_rms) / 20.0)

        join_idx = int(round(TOP_JOIN_SEC * SR))
        n_total = max(len(ref_top), join_idx + len(mix_piet))
        full_mix = np.zeros((n_total, 2), dtype=np.float64)
        full_mix[:len(ref_top)] += ref_top
        full_mix[join_idx:join_idx + len(mix_piet)] += mix_piet

        lo_r = rms_db(full_mix[int(0.05 * SR):int(17.6 * SR)])
        he_r = rms_db(full_mix[int(17.6 * SR):int(47.6 * SR)])
        no_r = rms_db(full_mix[int(47.7 * SR):join_idx])
        pi_r = rms_db(full_mix[join_idx:join_idx + int(14.4 * SR)])
        print(f"  [piece-so-far-4-{vkey}] RMS dB: LO={lo_r:.2f} | Herring={he_r:.2f} | Noor={no_r:.2f} | Piet={pi_r:.2f}")

        export_mp3(full_mix, f"piece-so-far-4-{vkey}.mp3", normalize=False)


def main():
    with open(VERSIONS_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    ref_top = np.fromfile(REF_TOP_F32, dtype="<f4").reshape(-1, 2).astype(np.float64)
    K.RNG = np.random.default_rng(20260410)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)

    args = sys.argv[1:]
    wanted = [a for a in args if a in ("P", "Q", "R", "S", "T")] or ["P", "Q", "R", "S", "T"]
    parts = tuple(a for a in args if a in ("main", "remade", "piece")) or ("main", "remade", "piece")
    for vkey in wanted:
        print(f"=== Rendering Version {vkey}: {data['versions'][vkey]['name']} ({','.join(parts)}) ===")
        render_version(vkey, data, ir_l, ir_r, ref_top, parts=parts)


if __name__ == "__main__":
    main()
