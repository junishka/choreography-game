#!/usr/bin/env python3
"""
Synthesizes the ~1-minute stereo reference sketch for "Laying Out" (Part 2).

Musical parameters:
- Pulse: 150 pulses/min (1 pulse = 0.4 s)
- Count: 2 pulses = 0.8 s
- Bar: 11 counts = 8.8 s
- Chord cycle (4 chords across 2 bars):
    Bar 1: Am9 (bass A2) -> Fmaj7 (bass F2)
    Bar 2: Dm9 (bass D2) -> G6/9  (bass G2)
- Structure (~60.5 s):
    Bars 1-2 (0.0s - 17.6s):  5+6 division — Organ 1, Bass Clarinet, Marimba
                              establishing the 4-chord cycle and 5+6 pulse.
    Bars 3-4 (17.6s - 35.2s): 5+6 division — Clarinet carries the slow Laying Out
                              tune (Phrase 1) over the top, with warm Viola &
                              Wordless Voice support.
    Bars 5-6 (35.2s - 52.8s): 7+4 division — Organ 1, Bass Clarinet, and Marimba
                              shift to the misremembered 7+4 grouping (chord turns
                              on count 8 instead of count 6) with the tune over top.
    Coda     (52.8s - 60.5s): Final calm Am9 resolution and natural room decay.

Pure synthesis using numpy and scipy only (no downloaded samples).
Outputs:
    sketch/laying-out-sketch.wav
    sketch/laying-out-sketch.mp3
"""

import os
import subprocess
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
PULSE_SEC = 60.0 / 150.0  # 0.4 s
COUNT_SEC = 2.0 * PULSE_SEC  # 0.8 s
BAR_COUNTS = 11.0
BAR_SEC = BAR_COUNTS * COUNT_SEC  # 8.8 s

# ---------------------------------------------------------------------------
# Pitch conversion
# ---------------------------------------------------------------------------
NOTE_MAP = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3,
    "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8,
    "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}


def note_to_freq(name: str) -> float:
    if name[-1].isdigit():
        octave = int(name[-1])
        pitch = name[:-1]
    else:
        raise ValueError(f"Invalid note name: {name}")
    midi = (octave + 1) * 12 + NOTE_MAP[pitch]
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))


# ---------------------------------------------------------------------------
# Filter helpers
# ---------------------------------------------------------------------------
def butter_lowpass(x, cutoff, order=2):
    nyq = 0.5 * SR
    wn = min(max(cutoff / nyq, 1e-4), 0.99)
    b, a = signal.butter(order, wn, btype="low")
    return signal.lfilter(b, a, x)


def butter_bandpass(x, low, high, order=2):
    nyq = 0.5 * SR
    lo = min(max(low / nyq, 1e-4), 0.98)
    hi = min(max(high / nyq, lo + 1e-4), 0.99)
    b, a = signal.butter(order, [lo, hi], btype="band")
    return signal.lfilter(b, a, x)


def peaking_filter(x, freq, q, gain_db):
    """Biquad peaking EQ filter."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2.0 * np.pi * freq / SR
    alpha = np.sin(w0) / (2.0 * q)
    b0 = 1.0 + alpha * A
    b1 = -2.0 * np.cos(w0)
    b2 = 1.0 - alpha * A
    a0 = 1.0 + alpha / A
    a1 = -2.0 * np.cos(w0)
    a2 = 1.0 - alpha / A
    b = np.array([b0, b1, b2]) / a0
    a = np.array([1.0, a1 / a0, a2 / a0])
    return signal.lfilter(b, a, x)


def resonant_formant(x, freq, bw):
    """2nd-order resonant bandpass filter for vocal/wood formants."""
    r = np.exp(-np.pi * bw / SR)
    w0 = 2.0 * np.pi * freq / SR
    b = np.array([1.0 - r, 0.0, -(1.0 - r)])
    a = np.array([1.0, -2.0 * r * np.cos(w0), r * r])
    return signal.lfilter(b, a, x)


# ---------------------------------------------------------------------------
# Instrument synthesizers
# ---------------------------------------------------------------------------
RNG = np.random.default_rng(2026)


def synth_organ1_note(freq, dur, vel=1.0, legato=False):
    """Warm chamber pipe organ (8' wooden flute + 4' flute + gentle 2-2/3' color)."""
    tail = 0.09
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int((dur if legato else max(dur - 0.025, 0.04)) * SR)

    # Subtle wind-chest pitch drift
    drift = 1.0 + 0.0008 * np.sin(2.0 * np.pi * 0.45 * t + RNG.uniform(0, 6.28))
    phase = 2.0 * np.pi * freq * np.cumsum(drift) / SR

    # Warm pipe harmonics (no harsh high buzz)
    harmonics = [
        (1, 1.00),
        (2, 0.40),
        (3, 0.16),
        (4, 0.10),
        (5, 0.035),
        (6, 0.018),
    ]
    y = np.zeros(n)
    for h, amp in harmonics:
        if h * freq < 0.42 * SR:
            y += amp * np.sin(h * phase + RNG.uniform(0, 0.2))

    # Gentle wooden pipe chiff on attack (28 ms)
    chiff_n = min(n, int(0.045 * SR))
    chiff_noise = RNG.standard_normal(chiff_n)
    chiff = butter_bandpass(chiff_noise, max(300, freq * 1.8), min(4500, freq * 3.8), order=2)
    chiff_env = np.exp(-np.arange(chiff_n) / (0.010 * SR)) * np.minimum(1.0, np.arange(chiff_n) / (0.003 * SR))
    y[:chiff_n] += 0.10 * chiff * chiff_env

    # Smooth pipe envelope — slightly crisper separation so pulse accents read clearly
    env = np.ones(n)
    att = min(int(0.015 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.045 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    y = butter_lowpass(y * env, 2100.0, order=2)
    return 0.21 * vel * y


def synth_marimba_note(freq, dur, vel=1.0):
    """Resonant rosewood concert marimba (1st, tuned 4th, subtle 10th + wooden knock)."""
    render_dur = max(dur + 0.55, 0.95)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    # Pitch-dependent natural decay
    tau1 = np.clip(0.50 * (260.0 / max(freq, 100.0)) ** 0.35, 0.20, 0.58)
    tau4 = tau1 * 0.16
    tau10 = 0.014

    att = np.minimum(1.0, t / 0.0028)
    y = (
        1.00 * np.sin(2.0 * np.pi * freq * t) * np.exp(-t / tau1)
        + 0.30 * np.sin(2.0 * np.pi * (4.0 * freq) * t) * np.exp(-t / tau4)
        + 0.065 * np.sin(2.0 * np.pi * (9.9 * freq) * t) * np.exp(-t / tau10)
    ) * att

    # Tactile medium-yarn rosewood mallet strike
    m_n = min(n, int(0.022 * SR))
    mallet = butter_bandpass(RNG.standard_normal(m_n), 420.0, 1650.0, order=2)
    mallet_env = np.exp(-np.arange(m_n) / (0.0038 * SR))
    y[:m_n] += 0.24 * mallet * mallet_env

    # Clear rosewood body resonance
    y = peaking_filter(y, 700.0, 1.1, 1.8)
    y = butter_lowpass(y, 5200.0, order=2)
    return 0.34 * vel * y


def synth_bass_clarinet_note(freq, dur, vel=1.0, fade_out=False):
    """Deep, velvety low bass clarinet (cylindrical bore: strong odd harmonics, clear attack)."""
    tail = 0.14
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.055, 0.08) * SR)

    # Very subtle organic breath vibrato on longer notes
    vib_on = np.clip((t - 0.50) / 0.45, 0.0, 1.0)
    vib = 1.0 + 0.0018 * vib_on * np.sin(2.0 * np.pi * 4.4 * t)
    phase = 2.0 * np.pi * freq * np.cumsum(vib) / SR

    # Odd-dominant cylindrical bore harmonics with rich 3rd/5th for clear pitch definition
    harmonics = [
        (1, 1.00),
        (2, 0.22),
        (3, 0.64),
        (4, 0.10),
        (5, 0.28),
        (6, 0.05),
        (7, 0.11),
        (9, 0.04),
    ]
    y = np.zeros(n)
    for h, amp in harmonics:
        if h * freq < 0.4 * SR:
            y += amp * np.sin(h * phase)

    # Subtle reed tongue articulation on onset
    tongue_n = min(n, int(0.035 * SR))
    tongue = butter_bandpass(RNG.standard_normal(tongue_n), 320.0, 1000.0, order=2)
    y[:tongue_n] += 0.06 * tongue * np.exp(-np.arange(tongue_n) / (0.010 * SR))

    breath = butter_bandpass(RNG.standard_normal(n), 350.0, 950.0, order=2)
    y += 0.018 * breath

    # Warm breath envelope with distinct articulation so rhythmic splits are felt
    env = np.ones(n)
    att = min(int(0.042 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.095 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0
    if fade_out:
        pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
        contour = (1.0 - 0.72 * pos ** 1.4)
    else:
        contour = 0.80 + 0.28 * np.exp(-t / 0.55)

    y = butter_lowpass(y * env * contour, 920.0, order=2)
    y = peaking_filter(y, 240.0, 1.1, 3.2)
    return 0.44 * vel * y


def synth_clarinet_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False):
    """Warm, liquid concert clarinet in the clarion register (round woody tone, never nasal)."""
    tail = 0.18
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.025, 0.05) * SR)

    # Subtle legato finger-transition approach if connected from previous note
    f_curve = np.full(n, freq, dtype=np.float64)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        glide_n = min(int(0.024 * SR), gate_n // 3)
        ratio = np.linspace(0.0, 1.0, glide_n)
        start_f = freq * (prev_freq / freq) ** 0.14
        f_curve[:glide_n] = start_f + (freq - start_f) * (0.5 - 0.5 * np.cos(np.pi * ratio))

    # Gentle delayed vibrato (subtle classical woodwind warmth)
    vib_depth = 0.0032 * np.clip((t - 0.38) / 0.50, 0.0, 1.0)
    vib_lfo = np.sin(2.0 * np.pi * 4.9 * t + RNG.uniform(0, 1.0))
    f_inst = f_curve * (1.0 + vib_depth * vib_lfo)
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # Pure, woody clarion clarinet spectrum (strong round fundamental, gentle odd overtones)
    harmonics = [
        (1, 1.00),
        (2, 0.09),
        (3, 0.25),
        (4, 0.05),
        (5, 0.08),
        (6, 0.02),
        (7, 0.025),
    ]
    y = np.zeros(n)
    for h, amp in harmonics:
        if h * freq < 0.42 * SR:
            y += amp * np.sin(h * phase)

    # Very subtle airy woodwind breath
    breath = butter_bandpass(RNG.standard_normal(n), 1400.0, 3200.0, order=2)
    y += 0.011 * breath

    # Expressive messa-di-voce phrase envelope
    env = np.ones(n)
    att = min(int((0.075 if dur >= 1.0 else 0.042) * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.13 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        bloom = 0.95 * (1.0 - 0.78 * pos ** 1.3)
    elif dur >= 1.1:
        bloom = 0.76 + 0.28 * np.sin(np.pi * pos ** 0.72)
    else:
        bloom = 0.92
    amp_vib = 1.0 + 0.03 * np.clip((t - 0.40) / 0.45, 0.0, 1.0) * vib_lfo

    y = y * env * bloom * amp_vib
    # Round wooden body warmth, roll off nasal 2kHz+ buzz
    y = peaking_filter(y, 680.0, 1.1, 2.2)
    y = peaking_filter(y, 1750.0, 1.3, -2.5)
    y = butter_lowpass(y, 2300.0, order=2)
    return 0.34 * vel * y


def synth_viola_note(freq, dur, vel=1.0, fade_out=False):
    """Warm bowed viola (dark woody body resonances, two-layer micro-chorus)."""
    tail = 0.28
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(dur * SR)

    y = np.zeros(n)
    for detune_cents, vib_hz, ph0 in [(-3.8, 4.7, 0.0), (3.8, 5.15, 2.1)]:
        f_det = freq * (2.0 ** (detune_cents / 1200.0))
        vib_on = np.clip((t - 0.35) / 0.5, 0.0, 1.0)
        f_inst = f_det * (1.0 + 0.0042 * vib_on * np.sin(2.0 * np.pi * vib_hz * t + ph0))
        phase = 2.0 * np.pi * np.cumsum(f_inst) / SR
        layer = np.zeros(n)
        for h in range(1, 9):
            if h * freq < 0.4 * SR:
                amp = (1.0 / (h ** 1.30)) * (1.0 if h != 2 else 0.78)
                layer += amp * np.sin(h * phase)
        y += 0.5 * layer

    bow = butter_bandpass(RNG.standard_normal(n), 750.0, 2100.0, order=2)
    y += 0.013 * bow

    y = peaking_filter(y, 260.0, 1.4, 3.2)
    y = peaking_filter(y, 520.0, 1.5, 2.0)
    y = butter_lowpass(y, 2000.0, order=2)

    env = np.ones(n)
    att = min(int(0.20 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.24 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0
    if fade_out:
        pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
        env *= (1.0 - 0.75 * pos ** 1.3)

    return 0.25 * vel * y * env


def synth_voice_note(freq, dur, vel=1.0, fade_out=False):
    """Wordless mezzo-soprano voice (warm 'oo/oh' parallel formant synthesis)."""
    tail = 0.34
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(dur * SR)

    y_raw = np.zeros(n)
    for detune_c, vib_hz, w in [(0.0, 5.1, 0.70), (5.5, 5.45, 0.30)]:
        f0 = freq * (2.0 ** (detune_c / 1200.0))
        vib_on = np.clip((t - 0.28) / 0.45, 0.0, 1.0)
        f_inst = f0 * (1.0 + 0.0055 * vib_on * np.sin(2.0 * np.pi * vib_hz * t))
        phase = 2.0 * np.pi * np.cumsum(f_inst) / SR
        g = np.zeros(n)
        for h in range(1, 11):
            if h * freq < 0.42 * SR:
                g += (1.0 / (h ** 1.45)) * np.sin(h * phase)
        y_raw += w * g

    air = butter_bandpass(RNG.standard_normal(n), 1100.0, 3000.0, order=2)
    source = y_raw + 0.038 * air

    # Warm round 'oo-oh' vocal formants (F1=420Hz, F2=880Hz, F3=2550Hz)
    f1 = resonant_formant(source, 420.0, 90.0)
    f2 = resonant_formant(source, 880.0, 130.0)
    f3 = resonant_formant(source, 2550.0, 220.0)
    y = 0.65 * f1 + 0.30 * f2 + 0.08 * f3 + 0.22 * butter_lowpass(y_raw, 720.0, order=2)

    env = np.ones(n)
    att = min(int(0.24 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.30 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0
    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        swell = 0.90 * (1.0 - 0.78 * pos ** 1.3)
    else:
        swell = 0.74 + 0.30 * np.sin(np.pi * pos ** 0.8)

    y = butter_lowpass(y * env * swell, 2800.0, order=2)
    return 0.32 * vel * y


# ---------------------------------------------------------------------------
# Stereo room reverb (synthetic wooden harbour-hall IR)
# ---------------------------------------------------------------------------
def build_room_ir(rt60=1.75):
    ir_len = int(2.3 * SR)
    t = np.arange(ir_len) / SR
    ir_l = np.zeros(ir_len)
    ir_r = np.zeros(ir_len)

    # Distinct warm wooden early reflections (14 ms to 68 ms)
    early_l = [(0.015, 0.42), (0.024, -0.34), (0.036, 0.28), (0.049, -0.22), (0.063, 0.16)]
    early_r = [(0.018, 0.40), (0.029, -0.32), (0.041, 0.27), (0.055, -0.20), (0.068, 0.15)]
    for dt, g in early_l:
        ir_l[int(dt * SR)] += g
    for dt, g in early_r:
        ir_r[int(dt * SR)] += g

    # Smooth diffuse late tail with frequency-dependent damping (warmer highs)
    n_l = RNG.standard_normal(ir_len)
    n_r = RNG.standard_normal(ir_len)
    onset = np.clip((t - 0.030) / 0.045, 0.0, 1.0)

    # Split into low/mid/high bands with shorter decay on highs
    lo_l = butter_lowpass(n_l, 700.0, 2) * np.exp(-6.91 * t / (rt60 * 1.10))
    lo_r = butter_lowpass(n_r, 700.0, 2) * np.exp(-6.91 * t / (rt60 * 1.10))
    mid_l = butter_bandpass(n_l, 700.0, 2600.0, 2) * np.exp(-6.91 * t / (rt60 * 0.82))
    mid_r = butter_bandpass(n_r, 700.0, 2600.0, 2) * np.exp(-6.91 * t / (rt60 * 0.82))
    hi_l = butter_bandpass(n_l, 2600.0, 6500.0, 2) * np.exp(-6.91 * t / (rt60 * 0.45))
    hi_r = butter_bandpass(n_r, 2600.0, 6500.0, 2) * np.exp(-6.91 * t / (rt60 * 0.45))

    tail_l = onset * (0.55 * lo_l + 0.40 * mid_l + 0.16 * hi_l)
    tail_r = onset * (0.55 * lo_r + 0.40 * mid_r + 0.16 * hi_r)

    ir_l = butter_lowpass(ir_l, 4200.0, 2) + 0.18 * tail_l
    ir_r = butter_lowpass(ir_r, 4200.0, 2) + 0.18 * tail_r

    # Normalize IR energy cleanly
    norm = np.sqrt(0.5 * (np.sum(ir_l ** 2) + np.sum(ir_r ** 2))) + 1e-9
    return ir_l / norm, ir_r / norm


# ---------------------------------------------------------------------------
# Score data — exact match to Part 2 tables in answer.md
# ---------------------------------------------------------------------------
# 11-count figure: list of (note, length_in_counts, accent_vel)
FIG_5_6_BAR1 = [
    # Am9 (5 counts = 3 + 2)
    ("A3", 0.5, 1.00), ("E4", 0.5, 0.72), ("B4", 0.5, 0.80),
    ("C5", 0.5, 0.86), ("B4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("A3", 0.5, 0.86), ("E4", 0.5, 0.72), ("C5", 1.0, 0.84),
    # Fmaj7 (6 counts = 3 + 3)
    ("F3", 0.5, 1.00), ("C4", 0.5, 0.72), ("A4", 0.5, 0.82),
    ("C5", 0.5, 0.88), ("A4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("F3", 0.5, 0.86), ("C4", 0.5, 0.72), ("E4", 0.5, 0.76),
    ("A4", 0.5, 0.82), ("E4", 1.0, 0.80),
]

FIG_5_6_BAR2 = [
    # Dm9 (5 counts = 3 + 2)
    ("D3", 0.5, 1.00), ("A3", 0.5, 0.72), ("F4", 0.5, 0.82),
    ("A4", 0.5, 0.86), ("F4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("D3", 0.5, 0.86), ("A3", 0.5, 0.72), ("F4", 1.0, 0.84),
    # G6/9 (6 counts = 3 + 3)
    ("G3", 0.5, 1.00), ("D4", 0.5, 0.72), ("A4", 0.5, 0.82),
    ("B4", 0.5, 0.88), ("A4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("G3", 0.5, 0.86), ("D4", 0.5, 0.72), ("G4", 0.5, 0.76),
    ("E4", 0.5, 0.80), ("D4", 1.0, 0.78),
]

FIG_7_4_BAR1 = [
    # Am9 (7 counts = 3 + 2 + 2)
    ("A3", 0.5, 1.00), ("E4", 0.5, 0.72), ("B4", 0.5, 0.80),
    ("C5", 0.5, 0.86), ("B4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("A3", 0.5, 0.86), ("E4", 0.5, 0.72), ("A4", 0.5, 0.80), ("E4", 0.5, 0.70),
    ("A3", 0.5, 0.94), ("E4", 0.5, 0.74), ("C5", 1.0, 0.86),
    # Fmaj7 (4 counts = 2 + 2) — enters LATE on count 8!
    ("F3", 0.5, 1.02), ("C4", 0.5, 0.74), ("A4", 0.5, 0.86), ("E4", 0.5, 0.72),
    ("F3", 0.5, 0.88), ("C4", 0.5, 0.72), ("A4", 1.0, 0.84),
]

FIG_7_4_BAR2 = [
    # Dm9 (7 counts = 3 + 2 + 2)
    ("D3", 0.5, 1.00), ("A3", 0.5, 0.72), ("F4", 0.5, 0.82),
    ("A4", 0.5, 0.86), ("F4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("D3", 0.5, 0.86), ("A3", 0.5, 0.72), ("F4", 0.5, 0.80), ("A3", 0.5, 0.70),
    ("D3", 0.5, 0.94), ("A3", 0.5, 0.74), ("F4", 1.0, 0.86),
    # G6/9 (4 counts = 2 + 2) — enters LATE on count 8!
    ("G3", 0.5, 1.02), ("D4", 0.5, 0.74), ("B4", 0.5, 0.86), ("E4", 0.5, 0.72),
    ("G3", 0.5, 0.88), ("D4", 0.5, 0.72), ("G4", 1.0, 0.84),
]

# Bass clarinet line: (note, length_in_counts, vel)
BASS_5_6_BAR1 = [("A2", 3.0, 1.00), ("A2", 2.0, 0.80), ("F2", 3.0, 1.00), ("F2", 3.0, 0.82)]
BASS_5_6_BAR2 = [("D2", 3.0, 1.00), ("D2", 2.0, 0.80), ("G2", 3.0, 1.00), ("G2", 3.0, 0.82)]

BASS_7_4_BAR1 = [("A2", 3.0, 1.00), ("A2", 2.0, 0.80), ("A2", 2.0, 0.92), ("F2", 2.0, 1.04), ("F2", 2.0, 0.82)]
BASS_7_4_BAR2 = [("D2", 3.0, 1.00), ("D2", 2.0, 0.80), ("D2", 2.0, 0.92), ("G2", 2.0, 1.04), ("G2", 2.0, 0.82)]

# Laying Out slow tune (Phrase 1): (note_or_None, length_in_counts, vel)
TUNE_BAR1 = [
    (None, 1.0, 0.0),
    ("E5", 1.5, 0.94),
    ("C5", 0.5, 0.80),
    ("B4", 1.0, 0.86),
    ("C5", 1.0, 0.90),
    ("E5", 3.0, 1.02),
    ("C5", 1.0, 0.88),
    ("A4", 1.0, 0.82),
    (None, 1.0, 0.0),
]

TUNE_BAR2 = [
    (None, 1.0, 0.0),
    ("F5", 1.5, 1.00),
    ("E5", 0.5, 0.84),
    ("D5", 1.0, 0.90),
    ("C5", 1.0, 0.86),
    ("D5", 2.5, 0.98),
    ("E5", 0.5, 0.92),
    ("B4", 2.0, 0.86),
    (None, 1.0, 0.0),
]

# Verify exact 11.0-count sums for every single bar!
for name, seq in [
    ("FIG_5_6_BAR1", FIG_5_6_BAR1), ("FIG_5_6_BAR2", FIG_5_6_BAR2),
    ("FIG_7_4_BAR1", FIG_7_4_BAR1), ("FIG_7_4_BAR2", FIG_7_4_BAR2),
    ("BASS_5_6_BAR1", BASS_5_6_BAR1), ("BASS_5_6_BAR2", BASS_5_6_BAR2),
    ("BASS_7_4_BAR1", BASS_7_4_BAR1), ("BASS_7_4_BAR2", BASS_7_4_BAR2),
    ("TUNE_BAR1", TUNE_BAR1), ("TUNE_BAR2", TUNE_BAR2),
]:
    total = sum(item[1] for item in seq)
    assert abs(total - 11.0) < 1e-9, f"{name} sums to {total}, expected 11.0"


# ---------------------------------------------------------------------------
# Mixing helper
# ---------------------------------------------------------------------------
def add_mono_to_stereo(buf, x, start_sec, pan=0.0, gain=1.0):
    """Constant-power stereo placement."""
    s0 = int(round(start_sec * SR))
    s1 = min(len(buf), s0 + len(x))
    if s1 <= s0 or s0 < 0:
        return
    seg = x[:s1 - s0] * gain
    angle = (pan + 1.0) * (np.pi / 4.0)
    buf[s0:s1, 0] += seg * np.cos(angle)
    buf[s0:s1, 1] += seg * np.sin(angle)


def render():
    total_sec = 60.8
    total_samples = int(total_sec * SR)

    # Separate dry and wet-send stereo buses for realistic depth
    dry_bus = np.zeros((total_samples, 2), dtype=np.float64)
    wet_bus = np.zeros((total_samples, 2), dtype=np.float64)

    def place(x, start_sec, pan, gain, wet_send):
        add_mono_to_stereo(dry_bus, x, start_sec, pan=pan, gain=gain)
        add_mono_to_stereo(wet_bus, x, start_sec, pan=pan, gain=gain * wet_send)

    # Helper to render a figure bar on Organ 1 + Marimba
    def render_figure_bar(bar_idx, fig_seq, org_gain, mar_gain):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        for note, length_c, vel in fig_seq:
            dur = length_c * COUNT_SEC
            f = note_to_freq(note)
            if org_gain > 0:
                org = synth_organ1_note(f, dur, vel=vel)
                place(org, t_bar + cur, pan=-0.28, gain=org_gain, wet_send=0.34)
            if mar_gain > 0:
                mar = synth_marimba_note(f, dur, vel=vel)
                place(mar, t_bar + cur, pan=+0.34, gain=mar_gain, wet_send=0.22)
            cur += dur

    def render_bass_bar(bar_idx, bass_seq, gain):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        for note, length_c, vel in bass_seq:
            dur = length_c * COUNT_SEC
            f = note_to_freq(note)
            bc = synth_bass_clarinet_note(f, dur, vel=vel)
            place(bc, t_bar + cur, pan=-0.06, gain=gain, wet_send=0.26)
            cur += dur

    def render_tune_bar(bar_idx, tune_seq, gain):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        prev_f = None
        for note, length_c, vel in tune_seq:
            dur = length_c * COUNT_SEC
            if note is not None:
                f = note_to_freq(note)
                cl = synth_clarinet_note(f, dur, vel=vel, prev_freq=prev_f)
                place(cl, t_bar + cur, pan=+0.08, gain=gain, wet_send=0.28)
                prev_f = f
            else:
                prev_f = None
            cur += dur

    # -----------------------------------------------------------------------
    # CYCLE 1: Bars 0-1 (0.0s - 17.6s) — 5+6 pure foundation
    # -----------------------------------------------------------------------
    render_figure_bar(0, FIG_5_6_BAR1, org_gain=0.86, mar_gain=0.84)
    render_bass_bar(0, BASS_5_6_BAR1, gain=1.02)

    render_figure_bar(1, FIG_5_6_BAR2, org_gain=0.86, mar_gain=0.88)
    render_bass_bar(1, BASS_5_6_BAR2, gain=1.04)

    # -----------------------------------------------------------------------
    # CYCLE 2: Bars 2-3 (17.6s - 35.2s) — 5+6 + Laying Out Slow Tune (Phrase 1)
    # -----------------------------------------------------------------------
    render_figure_bar(2, FIG_5_6_BAR1, org_gain=0.72, mar_gain=0.82)
    render_bass_bar(2, BASS_5_6_BAR1, gain=1.00)
    render_tune_bar(2, TUNE_BAR1, gain=0.92)

    # Warm Viola inner-voice pads on the 5+6 harmonic blocks (low enough to stay out of tune's way)
    place(synth_viola_note(note_to_freq("C4"), 5.0 * COUNT_SEC, 0.85), 2 * BAR_SEC, pan=-0.40, gain=0.70, wet_send=0.45)
    place(synth_viola_note(note_to_freq("A3"), 6.0 * COUNT_SEC, 0.90), 2 * BAR_SEC + 5.0 * COUNT_SEC, pan=-0.40, gain=0.70, wet_send=0.45)

    # Soft Wordless Voice halo blooming on Bar 3's Fmaj7 E5 arrival
    place(synth_voice_note(note_to_freq("E5"), 3.0 * COUNT_SEC, 0.88), 2 * BAR_SEC + 5.0 * COUNT_SEC, pan=+0.24, gain=0.58, wet_send=0.55)

    render_figure_bar(3, FIG_5_6_BAR2, org_gain=0.72, mar_gain=0.84)
    render_bass_bar(3, BASS_5_6_BAR2, gain=1.00)
    render_tune_bar(3, TUNE_BAR2, gain=0.92)

    place(synth_viola_note(note_to_freq("A3"), 5.0 * COUNT_SEC, 0.85), 3 * BAR_SEC, pan=-0.40, gain=0.70, wet_send=0.45)
    place(synth_viola_note(note_to_freq("B3"), 6.0 * COUNT_SEC, 0.90), 3 * BAR_SEC + 5.0 * COUNT_SEC, pan=-0.40, gain=0.70, wet_send=0.45)
    place(synth_voice_note(note_to_freq("D5"), 2.5 * COUNT_SEC, 0.88), 3 * BAR_SEC + 5.0 * COUNT_SEC, pan=+0.24, gain=0.58, wet_send=0.55)

    # -----------------------------------------------------------------------
    # CYCLE 3: Bars 4-5 (35.2s - 52.8s) — 7+4 misremembered division + Tune
    # Bring marimba & bass clarinet forward slightly so the 7+4 split is unmistakable!
    # -----------------------------------------------------------------------
    render_figure_bar(4, FIG_7_4_BAR1, org_gain=0.78, mar_gain=0.94)
    render_bass_bar(4, BASS_7_4_BAR1, gain=1.14)
    render_tune_bar(4, TUNE_BAR1, gain=0.86)

    # Viola follows the 7+4 harmonic split (stretches 7 counts, turns late on count 8!)
    place(synth_viola_note(note_to_freq("C4"), 7.0 * COUNT_SEC, 0.86), 4 * BAR_SEC, pan=-0.40, gain=0.66, wet_send=0.45)
    place(synth_viola_note(note_to_freq("A3"), 4.0 * COUNT_SEC, 0.96), 4 * BAR_SEC + 7.0 * COUNT_SEC, pan=-0.40, gain=0.74, wet_send=0.45)

    render_figure_bar(5, FIG_7_4_BAR2, org_gain=0.78, mar_gain=0.94)
    render_bass_bar(5, BASS_7_4_BAR2, gain=1.14)
    render_tune_bar(5, TUNE_BAR2, gain=0.86)

    place(synth_viola_note(note_to_freq("A3"), 7.0 * COUNT_SEC, 0.86), 5 * BAR_SEC, pan=-0.40, gain=0.66, wet_send=0.45)
    place(synth_viola_note(note_to_freq("B3"), 4.0 * COUNT_SEC, 0.96), 5 * BAR_SEC + 7.0 * COUNT_SEC, pan=-0.40, gain=0.74, wet_send=0.45)

    # -----------------------------------------------------------------------
    # CODA: 52.8s - 60.8s — Gentle tonic Am9 resolution with natural diminuendo
    # -----------------------------------------------------------------------
    t_coda = 6 * BAR_SEC  # 52.8 s
    coda_dur = 4.6 * COUNT_SEC  # ~3.68 s natural fade into room tail
    place(synth_bass_clarinet_note(note_to_freq("A2"), coda_dur, 0.90, fade_out=True), t_coda, pan=-0.06, gain=0.96, wet_send=0.35)
    for n_org, g_org in [("A3", 0.44), ("E4", 0.38), ("B4", 0.30), ("C5", 0.32)]:
        org_c = synth_organ1_note(note_to_freq(n_org), coda_dur, 0.78, legato=True)
        # smooth organ diminuendo on final chord
        t_o = np.linspace(0.0, 1.0, len(org_c))
        org_c *= (1.0 - 0.78 * t_o ** 1.3)
        place(org_c, t_coda, pan=-0.24, gain=g_org, wet_send=0.45)
    place(synth_marimba_note(note_to_freq("A3"), 1.0, 0.82), t_coda, pan=+0.34, gain=0.76, wet_send=0.35)
    place(synth_marimba_note(note_to_freq("E4"), 1.0, 0.68), t_coda + 0.5 * COUNT_SEC, pan=+0.34, gain=0.64, wet_send=0.35)
    place(synth_marimba_note(note_to_freq("C5"), 1.5, 0.60), t_coda + 1.0 * COUNT_SEC, pan=+0.34, gain=0.58, wet_send=0.42)

    # Clarinet resolves gently to A4 (answering Bar 6's open B4!) with tender diminuendo
    place(synth_clarinet_note(note_to_freq("A4"), coda_dur, 0.85, fade_out=True), t_coda, pan=+0.08, gain=0.84, wet_send=0.45)
    place(synth_viola_note(note_to_freq("C4"), coda_dur, 0.82, fade_out=True), t_coda, pan=-0.38, gain=0.66, wet_send=0.50)
    place(synth_voice_note(note_to_freq("E5"), coda_dur, 0.78, fade_out=True), t_coda + 0.25, pan=+0.22, gain=0.54, wet_send=0.60)

    # -----------------------------------------------------------------------
    # Convolve wet bus with stereo room IR & master
    # -----------------------------------------------------------------------
    ir_l, ir_r = build_room_ir(rt60=1.75)
    rev_l = signal.fftconvolve(wet_bus[:, 0], ir_l, mode="full")[:total_samples]
    rev_r = signal.fftconvolve(wet_bus[:, 1], ir_r, mode="full")[:total_samples]
    # Slight stereo cross-feed in diffuse reverb for natural room cohesion
    reverb = np.column_stack([0.82 * rev_l + 0.18 * rev_r, 0.82 * rev_r + 0.18 * rev_l])

    mix = dry_bus + 0.65 * reverb

    # Clean gentle high-pass at 30 Hz (remove DC/subsonic)
    b_hp, a_hp = signal.butter(2, 30.0 / (0.5 * SR), btype="high")
    mix[:, 0] = signal.lfilter(b_hp, a_hp, mix[:, 0])
    mix[:, 1] = signal.lfilter(b_hp, a_hp, mix[:, 1])

    # Gentle fade-in (15 ms) and clean fade-out over final 1.2 s
    fi = int(0.015 * SR)
    fo = int(1.2 * SR)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    # Peak normalize to -1.5 dBFS (headroom, zero clipping)
    peak = np.max(np.abs(mix))
    target_peak = 10.0 ** (-1.5 / 20.0)
    mix = mix * (target_peak / (peak + 1e-12))

    # Write 16-bit stereo WAV
    out_dir = os.path.dirname(os.path.abspath(__file__))
    wav_path = os.path.join(out_dir, "laying-out-sketch.wav")
    mp3_path = os.path.join(out_dir, "laying-out-sketch.mp3")

    pcm = np.clip(np.round(mix * 32767.0), -32768, 32767).astype(np.int16)
    wavfile.write(wav_path, SR, pcm)

    # Convert to MP3 with ffmpeg
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", wav_path, "-b:a", "192k", mp3_path],
        check=True,
    )

    rms = np.sqrt(np.mean(mix ** 2))
    print(f"Rendered {wav_path} ({total_sec:.1f}s)")
    print(f"Peak: {20*np.log10(np.max(np.abs(mix))):.2f} dBFS | RMS: {20*np.log10(rms):.2f} dBFS")
    print(f"Converted {mp3_path}")


if __name__ == "__main__":
    render()
