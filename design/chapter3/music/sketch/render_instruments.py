#!/usr/bin/env python3
"""
Renders solo audition files for the three new acoustic pit instruments used in
Versions D, E, and F:
  - out/sketch/instrument-french-horn.mp3  (Version D, G2-A4)
  - out/sketch/instrument-guitar.mp3       (Version E, F2-F#4)
  - out/sketch/instrument-vibraphone.mp3   (Version F, F#3-B4)

Each file plays single notes across the instrument's working range in Mooring,
followed by one short phrase in the band's wooden theatre room.

Run from inside out/sketch/:
    python3 render_instruments.py
"""

import os
import re
import subprocess
import sys

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import instruments as I  # noqa: E402
import piano_sampler as P  # noqa: E402

K = I.K
SR = K.SR
PULSE_SEC = 0.4  # 150 pulses/min
TARGET_LUFS = -19.6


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


def render_and_export(name, total_sec, events_fn, ir_l, ir_r, pan=0.0, wet_send=0.34):
    n_samp = int(np.ceil(total_sec * SR))
    dry = np.zeros((n_samp, 2), dtype=np.float64)
    wet = np.zeros((n_samp, 2), dtype=np.float64)

    def place(x, start_sec, gain=1.0, p=pan, ws=wet_send):
        K.add_mono_to_stereo(dry, x, start_sec, pan=p, gain=gain)
        K.add_mono_to_stereo(wet, x, start_sec, pan=p, gain=gain * ws)

    events_fn(place)

    rev_l = signal.fftconvolve(wet[:, 0], ir_l, mode="full")[:n_samp]
    rev_r = signal.fftconvolve(wet[:, 1], ir_r, mode="full")[:n_samp]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])
    mix = dry + 0.74 * reverb
    mix[:, 0] = K.butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = K.butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = K.high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = K.high_shelf(mix[:, 1], 1600.0, 0.9)

    fi = int(0.012 * SR)
    fo = int(0.35 * SR)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    cur_lufs = measure_lufs(mix)
    scaled = mix * (10.0 ** ((TARGET_LUFS - cur_lufs) / 20.0))
    peak = float(np.max(np.abs(scaled)))
    max_pk = 10.0 ** (-1.5 / 20.0)
    if peak > max_pk:
        scaled *= max_pk / peak

    out_path = os.path.join(HERE, f"instrument-{name}.mp3")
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
    print(f"Wrote {out_path} | dur={total_sec:.1f}s | LUFS={final_lufs:.2f} | peak={final_pk:.3f}")


def main():
    K.RNG = np.random.default_rng(20260401)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)
    wanted = sys.argv[1:] if len(sys.argv) > 1 else ["french-horn", "guitar", "vibraphone", "piano"]

    # 1. Warm Pit French Horn (Version D range: G2-A4)
    def horn_demo(place):
        rng = np.random.default_rng(303)
        singles = [("G2", 1.25), ("D3", 1.25), ("A3", 1.25), ("E4", 1.25), ("A4", 1.35)]
        cur = 0.2
        for note, dur in singles:
            sig = I.synth_french_horn_note(K.note_to_freq(note), dur, vel=0.95, rng=rng)
            place(sig, cur, gain=1.0)
            cur += dur + 0.42
        # Short phrase from Version D (Am9 stepping -> Fmaj7 lean -> drop to D3)
        cur += 0.35
        phrase = [
            (0, 2, "A3"), (2, 1, "E4"), (3, 2, "G4"),
            (6, 2, "B3"), (8, 1, "E4"), (9, 2, "G4"),
            (12, 2, "A4"), (15, 2, "C4"),
            (18, 2, "F#4"), (20, 1, "D4"), (21, 1, "A3"), (22, 3, "D3"),
        ]
        prev_f = None
        for sp, lp, note in phrase:
            f = K.note_to_freq(note)
            is_end = (sp == 22)
            vel = 1.04 if sp % 6 == 0 else 0.90
            sig = I.synth_french_horn_note(f, lp * PULSE_SEC, vel=vel, prev_freq=prev_f, fade_out=is_end, rng=rng)
            place(sig, cur + sp * PULSE_SEC, gain=1.0)
            prev_f = f

    if "french-horn" in wanted:
        render_and_export("french-horn", 21.5, horn_demo, ir_l, ir_r, pan=-0.14, wet_send=0.38)

    # 2. Nylon-String Acoustic Guitar (Version E range: F2-F#4)
    def guitar_demo(place):
        rng = np.random.default_rng(202)
        singles = [("F2", 1.25), ("G2", 1.25), ("A2", 1.25), ("D3", 1.25), ("C4", 1.25), ("F#4", 1.25)]
        cur = 0.2
        for note, dur in singles:
            sig = I.synth_guitar_note(K.note_to_freq(note), dur, vel=0.95, damped=False, rng=rng)
            place(sig, cur, gain=1.0)
            cur += 1.40
        # Short fingerpicked phrase from Version E (Am9 -> Fmaj7 -> palm mute on count 8 -> D6/9)
        cur += 0.35
        phrase = [
            (0, 1, "A2", False), (1, 1, "E3", False), (2, 1, "C4", False),
            (3, 1, "A2", False), (4, 1, "E3", False), (5, 1, "B3", False),
            (6, 1, "A2", False), (7, 1, "E3", False), (8, 1, "G3", False),
            (9, 1, "A2", False), (10, 1, "E3", False), (11, 1, "B3", True),
            (12, 2, "F2", True), (13, 1, "C3", True),
            # pulses 14..17 palm-muted silence (hand gone)
            (18, 1, "D3", False), (19, 1, "A3", False), (20, 1, "F#4", False),
            (21, 3, "D3", False),
        ]
        for sp, lp, note, damp in phrase:
            vel = 1.02 if sp % 3 == 0 else 0.78
            sig = I.synth_guitar_note(K.note_to_freq(note), lp * PULSE_SEC, vel=vel, damped=damp, rng=rng)
            place(sig, cur + sp * PULSE_SEC, gain=1.0)

    if "guitar" in wanted:
        render_and_export("guitar", 21.5, guitar_demo, ir_l, ir_r, pan=+0.26, wet_send=0.30)

    # 3. Motor-Off Concert Vibraphone (Version F range: F#3-B4)
    def vib_demo(place):
        rng = np.random.default_rng(401)
        singles = [("F#3", 1.3), ("G3", 1.3), ("A3", 1.3), ("E4", 1.3), ("B4", 1.4)]
        cur = 0.2
        for note, dur in singles:
            sig = I.synth_vibraphone_note(K.note_to_freq(note), dur, vel=0.95, damped=False, rng=rng)
            place(sig, cur, gain=1.0)
            cur += 1.55
        # Short phrase from Version F (Am9 ringing -> Fmaj7 lean -> damper drop on count 8 -> C4 alone)
        cur += 0.35
        phrase = [
            (0, 3, "E4", True), (3, 1, "C4", True), (4, 1, "A3", True),
            (6, 3, "G4", True), (9, 2, "E4", True),
            (12, 2, "A4", True),  # damper drops dead at pulse 14!
            (16, 2, "C4", True),
            (18, 2, "F4", True), (21, 3, "B4", False),
        ]
        for sp, lp, note, damp in phrase:
            vel = 1.02 if sp % 6 == 0 else 0.88
            sig = I.synth_vibraphone_note(
                K.note_to_freq(note), lp * PULSE_SEC, vel=vel, damped=damp, fade_out=(sp == 21), rng=rng
            )
            place(sig, cur + sp * PULSE_SEC, gain=1.0)

    if "vibraphone" in wanted:
        render_and_export("vibraphone", 21.5, vib_demo, ir_l, ir_r, pan=+0.10, wet_send=0.34)

    # 4. Recorded Upright Piano (Version G range: D2-A4, built from repo/score/samples/piano-*.mp3)
    def piano_demo(place):
        # Single notes covering exact recorded + repitched pitches across G's range (including all +2st ties)
        singles = [
            ("D2", 1.0, 0.85), ("G2", 1.0, 0.85), ("D3", 0.9, 0.85),
            ("G3", 0.9, 0.85), ("A3", 0.9, 0.85), ("B3", 0.9, 0.85),
            ("E4", 0.9, 0.85), ("G4", 0.9, 0.85), ("A4", 1.1, 0.90),
        ]
        cur = 0.2
        for note, dur, vel in singles:
            sig = P.play_piano_note(note, dur, vel=vel, damped=True, shut_tau=0.11)
            place(sig, cur, gain=1.0, p=-0.06, ws=0.32)
            cur += dur + 0.28
        # Short two-hand Mooring phrase (Threes 1-3 -> count 8 pedal lift -> bare C4 -> fall onto D2+D3)
        cur += 0.30
        rh = [
            (0, 2, "A3", 0.92), (2, 1, "E4", 0.80), (3, 2, "G4", 0.88),
            (6, 2, "B3", 0.90), (8, 1, "E4", 0.80), (9, 2, "G4", 0.88),
            (12, 2, "A4", 0.96),
            # 14..15 total damper-lifted silence (count 8)
            (16, 2, "C4", 0.72),
            (18, 2, "F#4", 0.92), (20, 1, "D4", 0.82), (21, 1, "A3", 0.80), (22, 3, "D3", 0.94),
        ]
        lh = [
            (0, 5, ["A2", "E3", "C4"], 0.56),
            (6, 5, ["A2", "E3", "B3"], 0.54),
            (12, 2, ["F2", "C3", "A3"], 0.68),
            (13, 1, ["C4", "E4"], 0.50),
            # 14..17 completely silent
            (18, 3, ["D2", "A2", "F#3"], 0.60),
            (22, 3, ["D2"], 0.84),
        ]
        for sp, lp, note, vel in rh:
            is_end = (sp == 22)
            sig = P.play_piano_note(note, lp * PULSE_SEC, vel=vel, damped=(not is_end), shut_tau=0.095)
            place(sig, cur + sp * PULSE_SEC, gain=1.0, p=+0.05, ws=0.32)
        for sp, lp, notes, vel in lh:
            is_end = (sp == 22)
            for j, note in enumerate(notes):
                sig = P.play_piano_note(note, lp * PULSE_SEC, vel=vel, damped=(not is_end), shut_tau=0.095)
                place(sig, cur + sp * PULSE_SEC + j * 0.008, gain=0.82, p=-0.16, ws=0.34)

    if "piano" in wanted:
        render_and_export("piano", 23.5, piano_demo, ir_l, ir_r, pan=-0.06, wet_send=0.32)


if __name__ == "__main__":
    main()
