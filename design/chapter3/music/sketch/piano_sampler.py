#!/usr/bin/env python3
"""
Sample-based upright piano player for Chapter 3 (Round Three), built strictly
from the game's own CC0 recorded upright piano notes in repo/score/samples/piano-*.mp3
(no synthesis), following the exact selection, tuning-cent compensation, front-silence
trimming, peak levelling, repitching, and struck damper-release rules of repo/score/score.js.
"""

import os
import subprocess
import sys

import numpy as np
from scipy import interpolate

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
RUN_DIR = os.path.abspath(os.path.join(HERE, "..", ".."))
SAMPLES_DIR = os.path.join(RUN_DIR, "repo", "score", "samples")
if not os.path.isdir(SAMPLES_DIR):  # as filed in the repository: design/chapter3/music/sketch
    SAMPLES_DIR = os.path.abspath(os.path.join(HERE, "..", "..", "..", "..", "score", "samples"))

SR = 44100

PC = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3,
    "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8,
    "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}

# Exact recorded pitches, filenames, and measured tuning offsets (cents) from
# repo/score/samples/chapter1.js and repo/score/CREDITS.md, sorted ascending by MIDI
# (matching JS Object.entries integer-key iteration order in score.js line 1571).
RECORDED_PIANO = [
    # (midi, stem, cents_soft, cents_loud)
    (37, "Cs2", -6, -6),
    (41, "F2",   2,  2),
    (45, "A2",  -4, -2),
    (49, "Cs3",  2,  2),
    (53, "F3",   0,  0),
    (57, "A3",   2,  4),
    (61, "Cs4",  4,  6),
    (65, "F4",   4,  4),
    (69, "A4",   4,  6),
    (71, "B4",   8,  8),
    (75, "Ds5",  4,  4),
    (77, "F5",   4,  4),
    (79, "G5",   6,  4),
    (81, "A5",   4,  4),
]

_CACHE = {}
_RESAMP_CACHE = {}


def note_to_midi(name: str) -> int:
    return (int(name[-1]) + 1) * 12 + PC[name[:-1]]


def _load_sample(stem: str, soft: bool):
    key = (stem, soft)
    if key in _CACHE:
        return _CACHE[key]
    suffix = "-soft" if soft else ""
    path = os.path.join(SAMPLES_DIR, f"piano-{stem}{suffix}.mp3")
    proc = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"],
        capture_output=True,
        check=True,
    )
    x = np.frombuffer(proc.stdout, dtype="<f4").astype(np.float64)
    peak = float(np.max(np.abs(x))) + 1e-12
    # Match score.js line 1582: trim encoder front silence to 4 ms before 1.2% peak onset
    onset_idx = int(np.argmax(np.abs(x) >= peak * 0.012))
    from_idx = max(0, onset_idx - int(0.004 * SR))
    trimmed = x[from_idx:] / peak  # struck notes levelled by peak (score.js line 1583)
    _CACHE[key] = trimmed
    return trimmed


def pick_piano_source(midi: int, vel: float):
    """
    Pick nearest recorded upright piano note (strict '<' on ascending MIDI, matching
    score.js line 797) and soft/loud layer (vel > 0.62 -> loud, else soft, line 798).
    Returns (sample_midi, stem, soft, cents, semitone_shift, net_cents_shift, filename).
    """
    best = RECORDED_PIANO[0]
    for rec in RECORDED_PIANO[1:]:
        if abs(rec[0] - midi) < abs(best[0] - midi):
            best = rec
    s_midi, stem, c_soft, c_loud = best
    soft = vel <= 0.62
    cents = c_soft if soft else c_loud
    semi = midi - s_midi
    net_cents = semi * 100.0 - cents
    fname = f"piano-{stem}{'-soft' if soft else ''}.mp3"
    return s_midi, stem, soft, cents, semi, net_cents, fname


def _get_repitched(midi: int, soft: bool):
    key = (midi, soft)
    if key in _RESAMP_CACHE:
        return _RESAMP_CACHE[key]
    _, stem, _, _, _, net_cents, _ = pick_piano_source(midi, 0.5 if soft else 0.9)
    raw = _load_sample(stem, soft)
    # Exact playback rate matching score.js lines 804-805
    rate = 2.0 ** (net_cents / 1200.0)
    n_out = int(np.floor((len(raw) - 2) / rate))
    pos = np.arange(n_out, dtype=np.float64) * rate
    f_interp = interpolate.interp1d(
        np.arange(len(raw), dtype=np.float64), raw, kind="cubic", copy=False, assume_sorted=True
    )
    y = f_interp(pos)
    _RESAMP_CACHE[key] = y
    return y


def play_piano_note(note_name: str, dur: float, vel: float = 0.85, damped: bool = True, shut_tau: float = 0.11):
    """
    Render one upright piano note from the real recorded CC0 sample, repitched by
    exact playbackRate (including measured tuning cents compensation) and shaped
    with score.js's struck attack and damper-pedal release.
    """
    midi = note_to_midi(note_name)
    soft = vel <= 0.62
    y = _get_repitched(midi, soft)

    # Cap total render length
    if damped:
        # Hold cleanly for `dur`, then apply upright felt damper release (exp(-t / shut_tau))
        # matching score.js line 806-807 (struck shut = 0.11 s)
        tail_sec = min(0.75, shut_tau * 5.5)
        total_n = min(len(y), int((dur + tail_sec) * SR))
        y = y[:total_n].copy()
        gate_n = min(total_n, int(dur * SR))
        if gate_n < total_n:
            t_rel = np.arange(total_n - gate_n, dtype=np.float64) / SR
            y[gate_n:] *= np.exp(-t_rel / shut_tau)
            # Smooth final 12 ms zero-tap to guarantee zero clicks
            fo = min(total_n - gate_n, int(0.012 * SR))
            y[-fo:] *= np.linspace(1.0, 0.0, fo)
    else:
        # Undamped / sustain pedal held to natural string decay
        total_n = min(len(y), int(max(dur + 2.4, 3.8) * SR))
        y = y[:total_n].copy()
        fo = min(total_n, int(0.25 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    # Crisp 2 ms anti-click attack ramp matching score.js struck open = 0.0015 s
    att_n = min(len(y), int(0.002 * SR))
    if att_n > 0:
        y[:att_n] *= np.linspace(0.0, 1.0, att_n)

    # Subtle touch weighting (loud layer carries slightly more energy than soft layer)
    touch_gain = 0.56 * vel
    return touch_gain * y
