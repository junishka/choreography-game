#!/usr/bin/env python3
"""
Renders solo auditions and Chapter 5 breath/corridor sounds into out5/:
  - instrument-voice.mp3         (existing band voice K.synth_voice_note alone — honest test)
  - instrument-voice-remade.mp3  (remade single woman's closed-lips hum — same test for A/B)
  - instrument-harp.mp3          (pit lever harp, C3-E5)
  - instrument-alto-flute.mp3    (wooden pit alto flute, G3-E5)
  - instrument-bowed-cello.mp3   (single bowed pit cello, D2-A3)
  - breath-berit.mp3             (Berit 44: out 5, in 4, twice at full speed)
  - breath-held.mp3              (Berit: wait empty at bottom + hold full at top)
  - breath-sunniva.mp3           (Sunniva 51: older, lower, slower)
  - breath-six.mp3               (six porters, soft, stereo)
  - first-breath.mp3             (newborn's first gasp and cry behind a door, once)

Run from inside out5/:
    python3 render_instruments5.py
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

import instruments5 as I  # noqa: E402

K = I.K
SR = K.SR
PULSE_SEC = 0.4
TARGET_LUFS = -20.8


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
        if x.ndim == 2:
            i0 = int(round(start_sec * SR))
            e0 = min(n_samp, i0 + len(x))
            if e0 > i0:
                dry[i0:e0] += gain * x[:e0 - i0]
                wet[i0:e0] += (gain * ws) * x[:e0 - i0]
        else:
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
    fo = int(0.24 * SR)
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
    print(f"Wrote {filename:28s} | dur={total_sec:5.1f}s | LUFS={final_lufs:6.2f} | peak={final_pk:.3f} ({20*np.log10(max(final_pk,1e-9)):6.2f} dBFS)")


def main():
    K.RNG = np.random.default_rng(20260510)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)
    all_names = [
        "voice", "voice-remade", "harp", "alto-flute", "bowed-cello",
        "breath-berit", "breath-held", "breath-sunniva", "breath-six", "first-breath",
    ]
    wanted = sys.argv[1:] if len(sys.argv) > 1 else all_names

    # 1. Existing band voice (K.synth_voice_note) across low-to-high range + two nines
    if "voice" in wanted:
        def demo_voice(place):
            K.RNG = np.random.default_rng(5101)
            singles = [("G3", 1.2), ("A3", 2.0), ("C4", 1.2), ("E4", 2.0), ("A4", 1.2), ("A5", 2.0)]
            cur = 0.2
            for note, dur in singles:
                place(K.synth_voice_note(K.note_to_freq(note), dur, vel=0.95), cur, pan=0.0, ws=0.36)
                cur += dur + 0.45
            # Two nines: 3+2 out, 4 rest | 5 out, 4 rest
            cur += 0.3
            place(K.synth_voice_note(K.note_to_freq("A3"), 3 * PULSE_SEC, vel=0.95), cur, pan=0.0, ws=0.36)
            place(K.synth_voice_note(K.note_to_freq("G3"), 2 * PULSE_SEC, vel=0.92), cur + 3 * PULSE_SEC, pan=0.0, ws=0.36)
            place(K.synth_voice_note(K.note_to_freq("C4"), 5 * PULSE_SEC, vel=0.95), cur + 9 * PULSE_SEC, pan=0.0, ws=0.36)
        render_and_export("instrument-voice.mp3", 20.5, demo_voice, ir_l, ir_r)

    # 2. Remade single woman's hum across chest-hum range (E3-E4) + two nines (3+2 out, 4 rest | 5 out, 4 rest)
    if "voice-remade" in wanted:
        def demo_voice_remade(place):
            rng = np.random.default_rng(5102)
            singles = [("E3", 1.2), ("G3", 2.0), ("A3", 1.2), ("C4", 2.0), ("D4", 1.2), ("E4", 2.0)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_voice_remade_note(K.note_to_freq(note), dur, vel=0.96, role="sunniva", rng=rng), cur, pan=-0.04, ws=0.30)
                cur += dur + 0.45
            cur += 0.3
            # Nine 1: A3 (3) -> G3 (2), 4 rest; Nine 2: C4 (5), 4 rest (with subtle breath in on 6-9)
            fA, fG, fC = K.note_to_freq("A3"), K.note_to_freq("G3"), K.note_to_freq("C4")
            place(I.synth_voice_remade_note(fA, 3 * PULSE_SEC, vel=0.96, role="sunniva", rng=rng), cur, pan=-0.04, ws=0.30)
            place(I.synth_voice_remade_note(fG, 2 * PULSE_SEC, vel=0.90, prev_freq=fA, role="sunniva", rng=rng), cur + 3 * PULSE_SEC, pan=-0.04, ws=0.30)
            place(I.synth_human_breath("in", 4 * PULSE_SEC, who="sunniva", level=0.38, rng=rng), cur + 5 * PULSE_SEC, pan=-0.04, ws=0.10)
            place(I.synth_voice_remade_note(fC, 5 * PULSE_SEC, vel=0.96, role="sunniva", rng=rng), cur + 9 * PULSE_SEC, pan=-0.04, ws=0.30)
        render_and_export("instrument-voice-remade.mp3", 20.5, demo_voice_remade, ir_l, ir_r)

    # 3. Pit Lever Harp (C3-E5)
    if "harp" in wanted:
        def demo_harp(place):
            rng = np.random.default_rng(5103)
            singles = [("C3", 1.2), ("E3", 1.2), ("A3", 1.2), ("C4", 1.2), ("E4", 1.2), ("A4", 1.2), ("E5", 1.2)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_harp_note(K.note_to_freq(note), dur, vel=0.92, damped=False, rng=rng), cur, pan=+0.20, ws=0.34)
                cur += 1.32
            cur += 0.35
            phrase = ["A3", "E4", "C4", "A3", "E4", "C4", "A3", "E4", "C4", "F3", "C4", "A3", "F3", "C4", "A3"]
            for i, note in enumerate(phrase):
                place(I.synth_harp_note(K.note_to_freq(note), PULSE_SEC, vel=0.86, damped=True, rng=rng), cur + i * PULSE_SEC, pan=+0.20, ws=0.34)
        render_and_export("instrument-harp.mp3", 17.5, demo_harp, ir_l, ir_r)

    # 4. Wooden Pit Alto Flute (G3-E5)
    if "alto-flute" in wanted:
        def demo_flute(place):
            rng = np.random.default_rng(5104)
            singles = [("G3", 1.2), ("A3", 1.2), ("C4", 1.2), ("E4", 1.2), ("A4", 1.2), ("D5", 1.2)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_alto_flute_note(K.note_to_freq(note), dur, vel=0.94, rng=rng), cur, pan=+0.22, ws=0.38)
                cur += 1.48
            cur += 0.35
            phrase = [(0, 1, "A3"), (1, 1, "C4"), (2, 1, "E4"), (3, 1, "G4"), (5, 1, "A3"), (6, 1, "C4"), (7, 2, "F4")]
            prev = None
            for sp, lp, note in phrase:
                f = K.note_to_freq(note)
                place(I.synth_alto_flute_note(f, lp * PULSE_SEC, vel=0.92, prev_freq=prev, rng=rng), cur + sp * PULSE_SEC, pan=+0.22, ws=0.38)
                prev = f
        render_and_export("instrument-alto-flute.mp3", 14.5, demo_flute, ir_l, ir_r)

    # 5. Single Bowed Pit Cello (D2-A3)
    if "bowed-cello" in wanted:
        def demo_bcello(place):
            rng = np.random.default_rng(5105)
            singles = [("D2", 1.2), ("F2", 1.2), ("G2", 1.2), ("A2", 1.2), ("D3", 1.2), ("A3", 1.2)]
            cur = 0.2
            for note, dur in singles:
                place(I.synth_bowed_cello_note(K.note_to_freq(note), dur, vel=0.95, rng=rng), cur, pan=-0.18, ws=0.34)
                cur += 1.50
            cur += 0.30
            phrase = [(0, 1, "A2"), (1, 1, "E3"), (2, 1, "C3"), (3, 1, "E3"), (4, 1, "A2"), (5, 1, "E3"), (6, 2, "A2"), (8, 5, "A2")]
            prev = None
            for sp, lp, note in phrase:
                f = K.note_to_freq(note)
                place(I.synth_bowed_cello_note(f, lp * PULSE_SEC, vel=0.94, prev_freq=prev, fade_out=(sp == 8), rng=rng), cur + sp * PULSE_SEC, pan=-0.18, ws=0.34)
                prev = f
        render_and_export("instrument-bowed-cello.mp3", 16.5, demo_bcello, ir_l, ir_r)

    # 6. breath-berit.mp3: out over 5 (2.0 s), in over 4 (1.6 s), twice, full speed
    if "breath-berit" in wanted:
        def demo_berit(place):
            rng = np.random.default_rng(5201)
            for k in range(2):
                t0 = 0.15 + k * 9 * PULSE_SEC
                place(I.synth_human_breath("out", 5 * PULSE_SEC, who="berit", level=1.0, rng=rng), t0, gain=1.0, pan=0.0, ws=0.14)
                place(I.synth_human_breath("in", 4 * PULSE_SEC, who="berit", level=1.0, rng=rng), t0 + 5 * PULSE_SEC, gain=1.0, pan=0.0, ws=0.14)
        render_and_export("breath-berit.mp3", 7.8, demo_berit, ir_l, ir_r, normalize=False)

    # 7. breath-held.mp3: out 5 (2.0 s) -> wait empty at bottom (1.6 s) -> in 4 (1.6 s) -> hold full at top (1.5 s) -> out 5 (2.0 s) -> in 4 (1.6 s)
    if "breath-held" in wanted:
        def demo_held(place):
            rng = np.random.default_rng(5202)
            t = 0.15
            place(I.synth_human_breath("out", 5 * PULSE_SEC, who="berit", level=1.0, rng=rng), t, gain=1.0, pan=0.0, ws=0.14)
            t += 5 * PULSE_SEC + 1.60  # empty wait at bottom
            place(I.synth_human_breath("in", 4 * PULSE_SEC, who="berit", level=1.0, rng=rng), t, gain=1.0, pan=0.0, ws=0.14)
            t += 4 * PULSE_SEC + 1.50  # full hold at top
            place(I.synth_human_breath("out", 5 * PULSE_SEC, who="berit", level=1.0, rng=rng), t, gain=1.0, pan=0.0, ws=0.14)
            t += 5 * PULSE_SEC
            place(I.synth_human_breath("in", 4 * PULSE_SEC, who="berit", level=1.0, rng=rng), t, gain=1.0, pan=0.0, ws=0.14)
        render_and_export("breath-held.mp3", 11.0, demo_held, ir_l, ir_r, normalize=False)

    # 8. breath-sunniva.mp3: older, lower, slower (2.5 s out, 2.1 s in, twice)
    if "breath-sunniva" in wanted:
        def demo_sunniva(place):
            rng = np.random.default_rng(5203)
            for k in range(2):
                t0 = 0.15 + k * 4.6
                place(I.synth_human_breath("out", 2.5, who="sunniva", level=1.0, rng=rng), t0, gain=1.0, pan=-0.08, ws=0.16)
                place(I.synth_human_breath("in", 2.1, who="sunniva", level=1.0, rng=rng), t0 + 2.5, gain=1.0, pan=-0.08, ws=0.16)
        render_and_export("breath-sunniva.mp3", 9.8, demo_sunniva, ir_l, ir_r, normalize=False)

    # 9. breath-six.mp3: six people, soft, stereo, twice
    if "breath-six" in wanted:
        def demo_six(place):
            rng = np.random.default_rng(5204)
            for k in range(2):
                t0 = 0.15 + k * 9 * PULSE_SEC
                place(I.synth_six_breaths_cycle(5 * PULSE_SEC, 4 * PULSE_SEC, level=1.0, rng=rng), t0, gain=1.0, ws=0.26)
        render_and_export("breath-six.mp3", 8.0, demo_six, ir_l, ir_r, normalize=False)

    # 10. first-breath.mp3: baby's first breath and raw cry behind a door, once, no sweetness
    if "first-breath" in wanted:
        def demo_baby(place):
            rng = np.random.default_rng(5205)
            place(I.synth_first_breath_cry(rng=rng), 0.15, gain=0.92, pan=+0.18, ws=0.32)
        render_and_export("first-breath.mp3", 4.4, demo_baby, ir_l, ir_r, normalize=False)


if __name__ == "__main__":
    main()
