#!/usr/bin/env python3
"""
Renders solo audition files for Chapter 4:
  - out4/sketch/instrument-viola.mp3        (the band's existing viola alone at the front — honest test)
  - out4/sketch/instrument-viola-remade.mp3 (single-player solo viola remake — same test phrase for A/B)
  - out4/sketch/instrument-chime-bars.mp3   (classroom wooden-box chime bars, C4-G5)
  - out4/sketch/instrument-pizz-cello.mp3   (thumb-plucked acoustic pit cello, C2-A3)
  - out4/sketch/instrument-guitar.mp3       (nylon-string acoustic guitar, E2-E5)
  - out4/sketch/foot.mp3                    (Noor's bare foot flat on the school hall floor)
  - out4/sketch/rope.mp3                    (falling 9 m braided rope on hall floorboards)

Run from inside out4/sketch/:
    python3 render_instruments4.py
"""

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
PULSE_SEC = 0.4
TARGET_LUFS = -20.8  # matched closely to now4/ref-noor-certain (-21.0 LUFS)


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


def render_and_export(filename, total_sec, events_fn, ir_l, ir_r, target_lufs=TARGET_LUFS, normalize=True, rev_gain=0.74):
    n_samp = int(np.ceil(total_sec * SR))
    dry = np.zeros((n_samp, 2), dtype=np.float64)
    wet = np.zeros((n_samp, 2), dtype=np.float64)

    def place(x, start_sec, gain=1.0, pan=0.0, ws=0.34):
        K.add_mono_to_stereo(dry, x, start_sec, pan=pan, gain=gain)
        K.add_mono_to_stereo(wet, x, start_sec, pan=pan, gain=gain * ws)

    events_fn(place)

    rev_l = signal.fftconvolve(wet[:, 0], ir_l, mode="full")[:n_samp]
    rev_r = signal.fftconvolve(wet[:, 1], ir_r, mode="full")[:n_samp]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])
    mix = dry + rev_gain * reverb
    mix[:, 0] = K.butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = K.butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = K.high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = K.high_shelf(mix[:, 1], 1600.0, 0.9)

    fi = int(0.010 * SR)
    fo = int(0.28 * SR)
    if len(mix) > fi:
        mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    if len(mix) > fo:
        mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    if normalize:
        cur_lufs = measure_lufs(mix)
        scaled = mix * (10.0 ** ((target_lufs - cur_lufs) / 20.0))
    else:
        scaled = mix
    peak = float(np.max(np.abs(scaled)))
    max_pk = 10.0 ** (-1.5 / 20.0)
    if peak > max_pk:
        scaled *= max_pk / peak

    out_path = os.path.join(HERE, filename)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-c:a", "libmp3lame", "-b:a", "192k", out_path,
        ],
        input=scaled.astype("<f4").tobytes(),
        check=True,
    )
    final_lufs = measure_lufs(scaled)
    final_pk = float(np.max(np.abs(scaled)))
    print(f"Wrote {out_path} | dur={total_sec:.1f}s | LUFS={final_lufs:.2f} | peak={final_pk:.3f} ({20*np.log10(max(final_pk,1e-9)):.2f} dBFS)")


def main():
    K.RNG = np.random.default_rng(20260410)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)
    all_names = ["viola", "viola-remade", "chime-bars", "pizz-cello", "guitar", "foot", "rope"]
    wanted = sys.argv[1:] if len(sys.argv) > 1 else all_names

    viola_singles = [("C3", 1.25), ("G3", 1.25), ("D4", 1.25), ("A4", 1.25), ("E5", 1.25), ("G5", 1.35)]
    viola_phrase = [
        (0, 2, "E4"), (2, 2, "C4"), (4, 1, "B3"), (5, 3, "A3"),
        (8, 2, "C4"), (10, 1, "E4"), (11, 1, "A4"),
        (12, 2, "F#4"), (14, 2, "A4"), (16, 4, "D4"),
    ]

    # 1. Existing Band Viola (K.synth_viola_note alone at the front — honest audition)
    if "viola" in wanted:
        def viola_demo(place):
            K.RNG = np.random.default_rng(4101)
            cur = 0.2
            for note, dur in viola_singles:
                place(K.synth_viola_note(K.note_to_freq(note), dur, vel=0.95), cur, pan=-0.12, ws=0.40)
                cur += dur + 0.42
            cur += 0.35
            for sp, lp, note in viola_phrase:
                place(
                    K.synth_viola_note(K.note_to_freq(note), lp * PULSE_SEC, vel=0.96, fade_out=(sp == 16)),
                    cur + sp * PULSE_SEC,
                    pan=-0.12,
                    ws=0.40,
                )
        render_and_export("instrument-viola.mp3", 21.0, viola_demo, ir_l, ir_r)

    # 1b. Remade Solo Viola (identical singles & phrase for honest A/B comparison)
    if "viola-remade" in wanted:
        def viola_remade_demo(place):
            rng = np.random.default_rng(4107)
            cur = 0.2
            for note, dur in viola_singles:
                place(I.synth_viola_remade_note(K.note_to_freq(note), dur, vel=0.95, rng=rng), cur, pan=-0.12, ws=0.38)
                cur += dur + 0.42
            cur += 0.35
            prev_f = None
            for sp, lp, note in viola_phrase:
                f = K.note_to_freq(note)
                place(
                    I.synth_viola_remade_note(f, lp * PULSE_SEC, vel=0.96, prev_freq=prev_f, fade_out=(sp == 16), rng=rng),
                    cur + sp * PULSE_SEC,
                    pan=-0.12,
                    ws=0.38,
                )
                prev_f = f
        render_and_export("instrument-viola-remade.mp3", 21.0, viola_remade_demo, ir_l, ir_r)

    # 2. Classroom Chime Bars (C4-G5)
    if "chime-bars" in wanted:
        def chime_demo(place):
            rng = np.random.default_rng(4102)
            singles = [("C4", 1.2), ("E4", 1.2), ("A4", 1.2), ("D5", 1.2), ("F#5", 1.2), ("G5", 1.3)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_chime_bar_note(K.note_to_freq(note), dur, vel=0.95, damped=False, rng=rng), cur, pan=+0.24, ws=0.34)
                cur += 1.45
            cur += 0.35
            phrase = [
                (0, 2, "E5"), (2, 2, "C5"), (4, 2, "B4"), (6, 2, "A4"),
                (8, 2, "A4"), (10, 2, "C5"), (12, 2, "E5"), (16, 4, "F#5"),
            ]
            for sp, lp, note in phrase:
                place(I.synth_chime_bar_note(K.note_to_freq(note), lp * PULSE_SEC, vel=0.92, damped=False, rng=rng), cur + sp * PULSE_SEC, pan=+0.24, ws=0.34)
        render_and_export("instrument-chime-bars.mp3", 20.5, chime_demo, ir_l, ir_r)

    # 3. Plucked Cello (C2-A3)
    if "pizz-cello" in wanted:
        def pizz_demo(place):
            rng = np.random.default_rng(4103)
            singles = [("D2", 1.2), ("F2", 1.2), ("G2", 1.2), ("A2", 1.2), ("D3", 1.2), ("A3", 1.2)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_pizz_cello_note(K.note_to_freq(note), dur, vel=0.95, damped=False, rng=rng), cur, pan=-0.22, ws=0.30)
                cur += 1.45
            cur += 0.35
            phrase = [
                (0, 2, "A2"), (2, 2, "E3"), (4, 2, "A2"), (6, 2, "C3"),
                (8, 2, "F2"), (10, 2, "C3"), (12, 2, "A2"),
                (16, 4, "D2"),
            ]
            for sp, lp, note in phrase:
                place(I.synth_pizz_cello_note(K.note_to_freq(note), lp * PULSE_SEC, vel=0.95, damped=False, rng=rng), cur + sp * PULSE_SEC, pan=-0.22, ws=0.30)
        render_and_export("instrument-pizz-cello.mp3", 20.5, pizz_demo, ir_l, ir_r)

    # 4. Nylon-String Acoustic Guitar (E2-E5)
    if "guitar" in wanted:
        def guitar_demo(place):
            rng = np.random.default_rng(4104)
            singles = [("E2", 1.2), ("A2", 1.2), ("D3", 1.2), ("G3", 1.2), ("B3", 1.2), ("E4", 1.2), ("A4", 1.2)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_guitar_note(K.note_to_freq(note), dur, vel=0.95, damped=False, rng=rng), cur, pan=+0.18, ws=0.30)
                cur += 1.32
            cur += 0.30
            phrase = [
                (0, 2, "A3"), (2, 1, "E4"), (3, 1, "C4"), (4, 2, "B3"), (6, 2, "A3"),
                (8, 2, "D3"), (10, 1, "A3"), (11, 1, "F#4"), (12, 2, "E4"), (16, 4, "D4"),
            ]
            for sp, lp, note in phrase:
                place(I.synth_guitar_note(K.note_to_freq(note), lp * PULSE_SEC, vel=0.95, damped=False, rng=rng), cur + sp * PULSE_SEC, pan=+0.18, ws=0.30)
        render_and_export("instrument-guitar.mp3", 21.0, guitar_demo, ir_l, ir_r)

    # 5. Bare Foot (3 landings spaced 1.6 s apart so both single flat impact and room response are clear)
    if "foot" in wanted:
        def foot_demo(place):
            rng = np.random.default_rng(4105)
            for t0 in [0.15, 1.75, 3.35]:
                f_sig = I.synth_bare_foot(rng, level=1.0, variation=float(rng.uniform(-1.0, 1.0)))
                place(f_sig, t0, gain=1.0, pan=+0.08, ws=0.32)
        render_and_export("foot.mp3", 4.6, foot_demo, ir_l, ir_r, normalize=False)

    # 6. Falling Rope (2 drops spaced 2.2 s apart)
    if "rope" in wanted:
        def rope_demo(place):
            rng = np.random.default_rng(4106)
            for t0 in [0.15, 2.35]:
                r_sig = I.synth_falling_rope(rng, level=1.0, variation=float(rng.uniform(-1.0, 1.0)))
                place(r_sig, t0, gain=1.0, pan=-0.10, ws=0.28)
        render_and_export("rope.mp3", 4.6, rope_demo, ir_l, ir_r, normalize=False)


if __name__ == "__main__":
    main()
