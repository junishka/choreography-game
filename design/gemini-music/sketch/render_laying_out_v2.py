#!/usr/bin/env python3
"""
Synthesizes the revised ~1-minute stereo reference sketch (v2) for "Laying Out".

Matches the revised Part 2 tables in answer.md note-for-note:
- Pulse: 150 pulses/min (1 pulse = 0.4 s)
- Count: 2 pulses = 0.8 s
- Bar: 11 counts = 8.8 s
- Revised 4-chord cycle across 2 bars (with Dorian D6/9 lift in Bar 2):
    Bar 1: Am9 (bass A2)  -> Fmaj7 (bass F2)
    Bar 2: D6/9 (bass D2) -> G6/9  (bass G2)
- Revised architectural fixes over v1:
    1. Organ 1 NO LONGER doubles Marimba on every 0.5-count pulse. Marimba
       carries the crisp 11-count figure alone, while Organ 1 breathes on
       open sub-group chord anchors (1, 4 | 6, 9 in 5+6; 1, 4, 6 | 8, 10 in 7+4).
    2. True dynamic arc (quiet p intro -> mf/f Dorian bloom -> sudden mp hush
       for 7+4 -> ppp coda) targeting ~7+ dB dynamic range.
    3. Open, airy acoustic tone with real 500-1500 Hz midrange presence and
       silky upper overtones above 1.5 kHz (fixing v1's dark <500 Hz buildup).

Pure numpy/scipy synthesis (no external samples, no network).
Outputs:
    sketch/laying-out-sketch-v2.wav
    sketch/laying-out-sketch-v2.mp3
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

NOTE_MAP = {
    "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3,
    "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8,
    "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11,
}


def note_to_freq(name: str) -> float:
    octave = int(name[-1])
    pitch = name[:-1]
    midi = (octave + 1) * 12 + NOTE_MAP[pitch]
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))


# ---------------------------------------------------------------------------
# Filter helpers
# ---------------------------------------------------------------------------
def butter_lowpass(x, cutoff, order=2):
    wn = min(max(cutoff / (0.5 * SR), 1e-4), 0.99)
    b, a = signal.butter(order, wn, btype="low")
    return signal.lfilter(b, a, x)


def butter_highpass(x, cutoff, order=2):
    wn = min(max(cutoff / (0.5 * SR), 1e-4), 0.99)
    b, a = signal.butter(order, wn, btype="high")
    return signal.lfilter(b, a, x)


def butter_bandpass(x, low, high, order=2):
    lo = min(max(low / (0.5 * SR), 1e-4), 0.98)
    hi = min(max(high / (0.5 * SR), lo + 1e-4), 0.99)
    b, a = signal.butter(order, [lo, hi], btype="band")
    return signal.lfilter(b, a, x)


def peaking_filter(x, freq, q, gain_db):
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


def high_shelf(x, freq, gain_db, slope=0.7):
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2.0 * np.pi * freq / SR
    cw = np.cos(w0)
    sw = np.sin(w0)
    alpha = (sw / 2.0) * np.sqrt((A + 1.0 / A) * (1.0 / slope - 1.0) + 2.0)
    sqA = 2.0 * np.sqrt(A) * alpha
    b0 = A * ((A + 1.0) + (A - 1.0) * cw + sqA)
    b1 = -2.0 * A * ((A - 1.0) + (A + 1.0) * cw)
    b2 = A * ((A + 1.0) + (A - 1.0) * cw - sqA)
    a0 = (A + 1.0) - (A - 1.0) * cw + sqA
    a1 = 2.0 * ((A - 1.0) - (A + 1.0) * cw)
    a2 = (A + 1.0) - (A - 1.0) * cw - sqA
    return signal.lfilter(np.array([b0, b1, b2]) / a0, np.array([1.0, a1 / a0, a2 / a0]), x)


def resonant_formant(x, freq, bw):
    r = np.exp(-np.pi * bw / SR)
    w0 = 2.0 * np.pi * freq / SR
    b = np.array([1.0 - r, 0.0, -(1.0 - r)])
    a = np.array([1.0, -2.0 * r * np.cos(w0), r * r])
    return signal.lfilter(b, a, x)


# ---------------------------------------------------------------------------
# Open, luminous acoustic instrument synthesizers (v2)
# ---------------------------------------------------------------------------
RNG = np.random.default_rng(202602)


def synth_organ1_chord(notes, dur, vel=1.0, brightness=1.0, fade_out=False):
    """
    Airy wooden chamber pipe organ (8' Gedackt + 4' Principal + gentle 2' Flute)
    playing open, breathing sub-group chord anchors (NOT doubling every pulse).
    """
    tail = 0.22
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    # Leave a natural breath before the next sub-group strike
    gate_n = int(max(dur - 0.12, 0.15) * SR)

    y_tot = np.zeros(n)
    for idx, name in enumerate(notes):
        freq = note_to_freq(name)
        drift = 1.0 + 0.0007 * np.sin(2.0 * np.pi * (0.35 + 0.09 * idx) * t + RNG.uniform(0, 6.28))
        phase = 2.0 * np.pi * freq * np.cumsum(drift) / SR

        # Open 8' + 4' + gentle 2' pipe registration (shimmering midrange & air, zero buzzy saw)
        harmonics = [
            (1, 0.72),
            (2, 0.56 * (0.85 + 0.25 * brightness)),
            (3, 0.20 * brightness),
            (4, 0.18 * brightness),
            (6, 0.045 * brightness),
        ]
        voice = np.zeros(n)
        for h, amp in harmonics:
            if h * freq < 0.44 * SR:
                voice += amp * np.sin(h * phase + RNG.uniform(0, 0.4))

        # Subtle airy wooden pipe chiff on attack
        chiff_n = min(n, int(0.055 * SR))
        chiff = butter_bandpass(RNG.standard_normal(chiff_n), max(500, freq * 2.0), min(6000, freq * 5.0), order=2)
        chiff_env = np.exp(-np.arange(chiff_n) / (0.014 * SR)) * np.minimum(1.0, np.arange(chiff_n) / (0.004 * SR))
        voice[:chiff_n] += 0.09 * brightness * chiff * chiff_env

        # Slight upward weight toward upper chord voices for open air
        w = 0.85 + 0.10 * idx
        y_tot += w * voice

    y_tot /= max(len(notes) ** 0.72, 1.0)

    # Breathing swell envelope (gentle attack, natural breath decay into next sub-group)
    env = np.ones(n)
    att = min(int(0.065 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.16 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        contour = 1.0 - 0.82 * pos ** 1.25
    else:
        contour = 0.65 + 0.42 * np.exp(-t / 1.1)

    y_tot = y_tot * env * contour
    y_tot = butter_highpass(y_tot, 150.0, order=2)
    y_tot = butter_lowpass(y_tot, 5200.0, order=2)
    return 0.19 * vel * y_tot


def synth_marimba_note(freq, dur, vel=1.0, brightness=1.0):
    """
    Open, singing rosewood concert marimba (clear fundamental + ringing tuned 4th
    harmonic in 1-3.5 kHz + subtle 10th + crisp yarn-mallet wood knock).
    """
    render_dur = max(dur + 0.65, 1.05)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    tau1 = np.clip(0.52 * (280.0 / max(freq, 110.0)) ** 0.35, 0.22, 0.62)
    tau4 = tau1 * 0.24
    tau10 = 0.022

    att = np.minimum(1.0, t / 0.0022)
    y = (
        1.00 * np.sin(2.0 * np.pi * freq * t) * np.exp(-t / tau1)
        + (0.36 * brightness) * np.sin(2.0 * np.pi * (4.0 * freq) * t) * np.exp(-t / tau4)
        + (0.075 * brightness) * np.sin(2.0 * np.pi * (9.95 * freq) * t) * np.exp(-t / tau10)
    ) * att

    # Crisp medium-hard yarn mallet tap (clean rosewood articulation)
    m_n = min(n, int(0.020 * SR))
    mallet = butter_bandpass(RNG.standard_normal(m_n), 650.0, 2800.0, order=2)
    mallet_env = np.exp(-np.arange(m_n) / (0.0032 * SR))
    y[:m_n] += 0.24 * brightness * mallet * mallet_env

    # Open rosewood resonance — keep clean above bass
    y = butter_highpass(y, 130.0, order=2)
    y = peaking_filter(y, 900.0, 1.0, 2.2)
    y = butter_lowpass(y, 8200.0, order=2)
    return 0.36 * vel * y


def synth_bass_clarinet_note(freq, dur, vel=1.0, fade_out=False):
    """
    Velvety low bass clarinet — controlled sub-fundamental so it supports without
    bloating <150 Hz, with clear woody 3rd & 5th harmonics so every bass pitch reads.
    """
    tail = 0.16
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.06, 0.08) * SR)

    vib_on = np.clip((t - 0.55) / 0.45, 0.0, 1.0)
    vib = 1.0 + 0.0018 * vib_on * np.sin(2.0 * np.pi * 4.4 * t)
    phase = 2.0 * np.pi * freq * np.cumsum(vib) / SR

    # Balanced cylindrical bore: slightly tamer 1st so 3rd/5th woody tone speaks clearly
    harmonics = [
        (1, 0.78),
        (2, 0.24),
        (3, 0.72),
        (4, 0.12),
        (5, 0.34),
        (6, 0.06),
        (7, 0.14),
        (9, 0.05),
    ]
    y = np.zeros(n)
    for h, amp in harmonics:
        if h * freq < 0.4 * SR:
            y += amp * np.sin(h * phase)

    tongue_n = min(n, int(0.035 * SR))
    tongue = butter_bandpass(RNG.standard_normal(tongue_n), 420.0, 1400.0, order=2)
    y[:tongue_n] += 0.07 * tongue * np.exp(-np.arange(tongue_n) / (0.010 * SR))

    breath = butter_bandpass(RNG.standard_normal(n), 450.0, 1300.0, order=2)
    y += 0.018 * breath

    env = np.ones(n)
    att = min(int(0.045 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.11 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        contour = 1.0 - 0.80 * pos ** 1.3
    else:
        contour = 0.72 + 0.34 * np.exp(-t / 0.55)

    y = butter_lowpass(y * env * contour, 1350.0, order=2)
    return 0.34 * vel * y


def synth_clarinet_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False):
    """
    Open, singing concert clarinet in the clarion register (B4-F#5).
    Clear round fundamental (500-750 Hz) + liquid odd harmonics (1.5-3.2 kHz)
    + subtle natural air breath and expressive messa-di-voce phrasing.
    """
    tail = 0.20
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.025, 0.05) * SR)

    f_curve = np.full(n, freq, dtype=np.float64)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        glide_n = min(int(0.026 * SR), gate_n // 3)
        ratio = np.linspace(0.0, 1.0, glide_n)
        start_f = freq * (prev_freq / freq) ** 0.15
        f_curve[:glide_n] = start_f + (freq - start_f) * (0.5 - 0.5 * np.cos(np.pi * ratio))

    vib_depth = 0.0036 * np.clip((t - 0.36) / 0.45, 0.0, 1.0)
    vib_lfo = np.sin(2.0 * np.pi * 5.0 * t + RNG.uniform(0, 1.0))
    f_inst = f_curve * (1.0 + vib_depth * vib_lfo)
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # Luminous, open clarion spectrum: clear fundamental + liquid 3rd/5th overtones (silky, zero edge)
    harmonics = [
        (1, 1.00),
        (2, 0.11),
        (3, 0.29),
        (4, 0.05),
        (5, 0.09),
        (6, 0.025),
        (7, 0.025),
    ]
    y = np.zeros(n)
    for h, amp in harmonics:
        if h * freq < 0.44 * SR:
            y += amp * np.sin(h * phase)

    # Silky airy woodwind breath shimmer
    breath = butter_bandpass(RNG.standard_normal(n), 1800.0, 4800.0, order=2)
    y += 0.016 * breath

    env = np.ones(n)
    att = min(int((0.085 if dur >= 1.2 else 0.048) * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.15 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        bloom = 0.92 * (1.0 - 0.84 * pos ** 1.25)
    elif dur >= 1.2:
        bloom = 0.68 + 0.38 * np.sin(np.pi * pos ** 0.72)
    else:
        bloom = 0.88
    amp_vib = 1.0 + 0.035 * np.clip((t - 0.38) / 0.42, 0.0, 1.0) * vib_lfo

    y = y * env * bloom * amp_vib
    # Open woody presence in 700-1400 Hz, gentle silky roll-off above 4.8 kHz
    y = peaking_filter(y, 920.0, 1.0, 1.8)
    y = butter_lowpass(y, 4800.0, order=2)
    return 0.42 * vel * y


def synth_viola_note(freq, dur, vel=1.0, fade_out=False):
    """
    Singing bowed viola with rich open woody harmonics & subtle rosin sheen
    (blooms warmly on the Dorian D6/9 lift without darkening the mix).
    """
    tail = 0.30
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(dur * SR)

    y = np.zeros(n)
    for detune_cents, vib_hz, ph0 in [(-4.0, 4.8, 0.0), (4.0, 5.2, 2.0)]:
        f_det = freq * (2.0 ** (detune_cents / 1200.0))
        vib_on = np.clip((t - 0.30) / 0.45, 0.0, 1.0)
        f_inst = f_det * (1.0 + 0.0048 * vib_on * np.sin(2.0 * np.pi * vib_hz * t + ph0))
        phase = 2.0 * np.pi * np.cumsum(f_inst) / SR
        layer = np.zeros(n)
        for h in range(1, 12):
            if h * freq < 0.44 * SR:
                amp = (1.0 / (h ** 1.12)) * (1.0 if h != 2 else 0.85)
                layer += amp * np.sin(h * phase)
        y += 0.5 * layer

    bow = butter_bandpass(RNG.standard_normal(n), 1400.0, 4500.0, order=2)
    y += 0.020 * bow

    # Viola body warmth + silky bowed top (no 2.2 kHz scratch)
    y = butter_highpass(y, 180.0, order=2)
    y = peaking_filter(y, 560.0, 1.2, 2.0)
    y = butter_lowpass(y, 3800.0, order=2)

    env = np.ones(n)
    att = min(int(0.24 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.26 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        swell = 1.0 - 0.82 * pos ** 1.25
    else:
        swell = 0.62 + 0.44 * np.sin(np.pi * pos ** 0.78)

    return 0.28 * vel * y * env * swell


def synth_voice_note(freq, dur, vel=1.0, fade_out=False):
    """
    Luminous lyric mezzo-soprano wordless voice ('oh-ah' parallel formants with
    genuine 2.8 kHz singer's formant air).
    """
    tail = 0.36
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(dur * SR)

    y_raw = np.zeros(n)
    for detune_c, vib_hz, w in [(0.0, 5.1, 0.68), (5.0, 5.45, 0.32)]:
        f0 = freq * (2.0 ** (detune_c / 1200.0))
        vib_on = np.clip((t - 0.25) / 0.42, 0.0, 1.0)
        f_inst = f0 * (1.0 + 0.0058 * vib_on * np.sin(2.0 * np.pi * vib_hz * t))
        phase = 2.0 * np.pi * np.cumsum(f_inst) / SR
        g = np.zeros(n)
        for h in range(1, 13):
            if h * freq < 0.44 * SR:
                g += (1.0 / (h ** 1.25)) * np.sin(h * phase)
        y_raw += w * g

    air = butter_bandpass(RNG.standard_normal(n), 1800.0, 5200.0, order=2)
    source = y_raw + 0.045 * air

    # Warm open 'oh-ah' formants + silky 2.85 kHz singer's formant
    f1 = resonant_formant(source, 520.0, 95.0)
    f2 = resonant_formant(source, 1180.0, 145.0)
    f3 = resonant_formant(source, 2850.0, 240.0)
    y = 0.56 * f1 + 0.38 * f2 + 0.16 * f3 + 0.18 * butter_lowpass(y_raw, 900.0, order=2)

    env = np.ones(n)
    att = min(int(0.28 * SR), gate_n // 2)
    rel = min(n - gate_n, int(0.32 * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.1), 0.0, 1.0)
    if fade_out:
        swell = 0.90 * (1.0 - 0.82 * pos ** 1.25)
    else:
        swell = 0.58 + 0.48 * np.sin(np.pi * pos ** 0.78)

    y = butter_lowpass(y * env * swell, 5200.0, order=2)
    return 0.32 * vel * y


# ---------------------------------------------------------------------------
# Open concert-hall / wooden rehearsal room stereo IR
# ---------------------------------------------------------------------------
def build_room_ir(rt60=1.85):
    ir_len = int(2.4 * SR)
    t = np.arange(ir_len) / SR
    ir_l = np.zeros(ir_len)
    ir_r = np.zeros(ir_len)

    # Clear, airy wooden hall early reflections (14 ms to 72 ms)
    early_l = [(0.014, 0.44), (0.023, -0.35), (0.035, 0.29), (0.048, -0.22), (0.064, 0.16)]
    early_r = [(0.017, 0.42), (0.028, -0.33), (0.041, 0.28), (0.054, -0.20), (0.071, 0.15)]
    for dt, g in early_l:
        ir_l[int(dt * SR)] += g
    for dt, g in early_r:
        ir_r[int(dt * SR)] += g

    n_l = RNG.standard_normal(ir_len)
    n_r = RNG.standard_normal(ir_len)
    onset = np.clip((t - 0.028) / 0.042, 0.0, 1.0)

    # Balanced multi-band decay: let 1-5 kHz air breathe cleanly in the room!
    lo_l = butter_bandpass(n_l, 120.0, 650.0, 2) * np.exp(-6.91 * t / (rt60 * 1.02))
    lo_r = butter_bandpass(n_r, 120.0, 650.0, 2) * np.exp(-6.91 * t / (rt60 * 1.02))
    mid_l = butter_bandpass(n_l, 650.0, 2800.0, 2) * np.exp(-6.91 * t / (rt60 * 0.90))
    mid_r = butter_bandpass(n_r, 650.0, 2800.0, 2) * np.exp(-6.91 * t / (rt60 * 0.90))
    hi_l = butter_bandpass(n_l, 2800.0, 7500.0, 2) * np.exp(-6.91 * t / (rt60 * 0.58))
    hi_r = butter_bandpass(n_r, 2800.0, 7500.0, 2) * np.exp(-6.91 * t / (rt60 * 0.58))

    tail_l = onset * (0.42 * lo_l + 0.52 * mid_l + 0.24 * hi_l)
    tail_r = onset * (0.42 * lo_r + 0.52 * mid_r + 0.24 * hi_r)

    ir_l = butter_lowpass(ir_l, 6800.0, 2) + 0.22 * tail_l
    ir_r = butter_lowpass(ir_r, 6800.0, 2) + 0.22 * tail_r

    norm = np.sqrt(0.5 * (np.sum(ir_l ** 2) + np.sum(ir_r ** 2))) + 1e-9
    return ir_l / norm, ir_r / norm


# ---------------------------------------------------------------------------
# Revised Part 2 score data (EXACT match to answer.md tables!)
# ---------------------------------------------------------------------------
# Marimba 11-count figure: (note, length_in_counts, accent_vel)
FIG_5_6_BAR1 = [
    # Am9 (5.0 counts = 3 + 2; Step 9 revised to E4!)
    ("A3", 0.5, 1.00), ("E4", 0.5, 0.72), ("B4", 0.5, 0.82),
    ("C5", 0.5, 0.88), ("B4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("A3", 0.5, 0.88), ("E4", 0.5, 0.72), ("E4", 1.0, 0.82),
    # Fmaj7 (6.0 counts = 3 + 3)
    ("F3", 0.5, 1.02), ("C4", 0.5, 0.74), ("A4", 0.5, 0.84),
    ("C5", 0.5, 0.90), ("A4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("F3", 0.5, 0.88), ("C4", 0.5, 0.72), ("E4", 0.5, 0.78),
    ("A4", 0.5, 0.84), ("E4", 1.0, 0.80),
]

FIG_5_6_BAR2 = [
    # Dorian D6/9 (5.0 counts = 3 + 2; F#4!)
    ("D3", 0.5, 1.00), ("A3", 0.5, 0.72), ("F#4", 0.5, 0.86),
    ("A4", 0.5, 0.90), ("F#4", 0.5, 0.76), ("E4", 0.5, 0.68),
    ("D3", 0.5, 0.88), ("A3", 0.5, 0.72), ("F#4", 1.0, 0.86),
    # G6/9 (6.0 counts = 3 + 3)
    ("G3", 0.5, 1.02), ("D4", 0.5, 0.74), ("A4", 0.5, 0.84),
    ("B4", 0.5, 0.92), ("A4", 0.5, 0.74), ("E4", 0.5, 0.68),
    ("G3", 0.5, 0.88), ("D4", 0.5, 0.72), ("G4", 0.5, 0.78),
    ("E4", 0.5, 0.82), ("D4", 1.0, 0.80),
]

FIG_7_4_BAR1 = [
    # Am9 (7.0 counts = 3 + 2 + 2; Step 9 revised to B4!)
    ("A3", 0.5, 1.00), ("E4", 0.5, 0.72), ("B4", 0.5, 0.82),
    ("C5", 0.5, 0.88), ("B4", 0.5, 0.72), ("E4", 0.5, 0.68),
    ("A3", 0.5, 0.88), ("E4", 0.5, 0.72), ("B4", 0.5, 0.84), ("E4", 0.5, 0.70),
    ("A3", 0.5, 0.98), ("E4", 0.5, 0.76), ("C5", 1.0, 0.88),
    # Fmaj7 (4.0 counts = 2 + 2) — late arrival on count 8!
    ("F3", 0.5, 1.05), ("C4", 0.5, 0.76), ("A4", 0.5, 0.88), ("E4", 0.5, 0.72),
    ("F3", 0.5, 0.90), ("C4", 0.5, 0.74), ("A4", 1.0, 0.86),
]

FIG_7_4_BAR2 = [
    # Dorian D6/9 (7.0 counts = 3 + 2 + 2; F#4!)
    ("D3", 0.5, 1.00), ("A3", 0.5, 0.72), ("F#4", 0.5, 0.86),
    ("A4", 0.5, 0.90), ("F#4", 0.5, 0.76), ("E4", 0.5, 0.68),
    ("D3", 0.5, 0.88), ("A3", 0.5, 0.72), ("F#4", 0.5, 0.84), ("A3", 0.5, 0.70),
    ("D3", 0.5, 0.98), ("A3", 0.5, 0.76), ("F#4", 1.0, 0.88),
    # G6/9 (4.0 counts = 2 + 2) — late arrival on count 8!
    ("G3", 0.5, 1.05), ("D4", 0.5, 0.76), ("B4", 0.5, 0.90), ("E4", 0.5, 0.72),
    ("G3", 0.5, 0.90), ("D4", 0.5, 0.74), ("G4", 1.0, 0.86),
]

# Organ 1 open sub-group chord anchors (UN-LOCKED from Marimba's 0.5-count pulses!)
ORG_CHORD_AM9 = ["A3", "C4", "E4", "B4"]
ORG_CHORD_FMAJ7 = ["F3", "A3", "C4", "E4"]
ORG_CHORD_D69 = ["D3", "F#3", "A3", "B3", "E4"]
ORG_CHORD_G69 = ["G3", "B3", "D4", "E4", "A4"]

ORG_5_6_BAR1 = [
    (ORG_CHORD_AM9, 3.0, 0.95), (ORG_CHORD_AM9, 2.0, 0.70),
    (ORG_CHORD_FMAJ7, 3.0, 1.00), (ORG_CHORD_FMAJ7, 3.0, 0.74),
]
ORG_5_6_BAR2 = [
    (ORG_CHORD_D69, 3.0, 0.98), (ORG_CHORD_D69, 2.0, 0.74),
    (ORG_CHORD_G69, 3.0, 1.02), (ORG_CHORD_G69, 3.0, 0.76),
]
ORG_7_4_BAR1 = [
    (ORG_CHORD_AM9, 3.0, 0.95), (ORG_CHORD_AM9, 2.0, 0.70), (ORG_CHORD_AM9, 2.0, 0.92),
    (ORG_CHORD_FMAJ7, 2.0, 1.06), (ORG_CHORD_FMAJ7, 2.0, 0.76),
]
ORG_7_4_BAR2 = [
    (ORG_CHORD_D69, 3.0, 0.98), (ORG_CHORD_D69, 2.0, 0.72), (ORG_CHORD_D69, 2.0, 0.94),
    (ORG_CHORD_G69, 2.0, 1.06), (ORG_CHORD_G69, 2.0, 0.78),
]

# Bass Clarinet line (exact Part 2.1 tables)
BASS_5_6_BAR1 = [("A2", 3.0, 1.00), ("A2", 2.0, 0.76), ("F2", 3.0, 1.02), ("F2", 3.0, 0.78)]
BASS_5_6_BAR2 = [("D2", 3.0, 1.00), ("D2", 2.0, 0.76), ("G2", 3.0, 1.02), ("G2", 3.0, 0.78)]

BASS_7_4_BAR1 = [("A2", 3.0, 1.00), ("A2", 2.0, 0.76), ("A2", 2.0, 0.96), ("F2", 2.0, 1.08), ("F2", 2.0, 0.80)]
BASS_7_4_BAR2 = [("D2", 3.0, 1.00), ("D2", 2.0, 0.76), ("D2", 2.0, 0.96), ("G2", 2.0, 1.08), ("G2", 2.0, 0.80)]

# Revised spacious 5-note-per-bar Laying Out Slow Tune (exact Part 2.4 table!)
TUNE_BAR1 = [
    (None, 1.0, 0.0),
    ("E5", 2.0, 0.94),
    ("C5", 1.0, 0.82),
    ("B4", 1.0, 0.86),
    ("E5", 3.0, 1.04),
    ("C5", 2.0, 0.86),
    (None, 1.0, 0.0),
]

TUNE_BAR2 = [
    (None, 1.0, 0.0),
    ("F#5", 2.0, 1.05),
    ("E5", 1.0, 0.88),
    ("D5", 1.0, 0.84),
    ("E5", 3.0, 1.02),
    ("B4", 2.0, 0.84),
    (None, 1.0, 0.0),
]

# Verify every single bar sums to exact 11.0 counts!
for name, seq in [
    ("FIG_5_6_BAR1", FIG_5_6_BAR1), ("FIG_5_6_BAR2", FIG_5_6_BAR2),
    ("FIG_7_4_BAR1", FIG_7_4_BAR1), ("FIG_7_4_BAR2", FIG_7_4_BAR2),
    ("ORG_5_6_BAR1", ORG_5_6_BAR1), ("ORG_5_6_BAR2", ORG_5_6_BAR2),
    ("ORG_7_4_BAR1", ORG_7_4_BAR1), ("ORG_7_4_BAR2", ORG_7_4_BAR2),
    ("BASS_5_6_BAR1", BASS_5_6_BAR1), ("BASS_5_6_BAR2", BASS_5_6_BAR2),
    ("BASS_7_4_BAR1", BASS_7_4_BAR1), ("BASS_7_4_BAR2", BASS_7_4_BAR2),
    ("TUNE_BAR1", TUNE_BAR1), ("TUNE_BAR2", TUNE_BAR2),
]:
    total = sum(item[1] for item in seq)
    assert abs(total - 11.0) < 1e-9, f"{name} sums to {total}, expected 11.0"


# ---------------------------------------------------------------------------
# Mixing & Rendering
# ---------------------------------------------------------------------------
def add_mono_to_stereo(buf, x, start_sec, pan=0.0, gain=1.0):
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
    dry_bus = np.zeros((total_samples, 2), dtype=np.float64)
    wet_bus = np.zeros((total_samples, 2), dtype=np.float64)

    def place(x, start_sec, pan, gain, wet_send):
        add_mono_to_stereo(dry_bus, x, start_sec, pan=pan, gain=gain)
        add_mono_to_stereo(wet_bus, x, start_sec, pan=pan, gain=gain * wet_send)

    def render_marimba_bar(bar_idx, fig_seq, gain, brightness=1.0):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        for note, length_c, vel in fig_seq:
            dur = length_c * COUNT_SEC
            m = synth_marimba_note(note_to_freq(note), dur, vel=vel, brightness=brightness)
            place(m, t_bar + cur, pan=+0.46, gain=gain, wet_send=0.28)
            cur += dur

    def render_organ_anchors(bar_idx, org_seq, gain, brightness=1.0):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        for chord_notes, length_c, vel in org_seq:
            dur = length_c * COUNT_SEC
            o = synth_organ1_chord(chord_notes, dur, vel=vel, brightness=brightness)
            place(o, t_bar + cur, pan=-0.42, gain=gain, wet_send=0.40)
            cur += dur

    def render_bass_bar(bar_idx, bass_seq, gain, skip_first_n=0):
        t_bar = bar_idx * BAR_SEC
        cur = 0.0
        for idx, (note, length_c, vel) in enumerate(bass_seq):
            dur = length_c * COUNT_SEC
            if idx >= skip_first_n:
                bc = synth_bass_clarinet_note(note_to_freq(note), dur, vel=vel)
                place(bc, t_bar + cur, pan=-0.10, gain=gain, wet_send=0.24)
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
                place(cl, t_bar + cur, pan=+0.10, gain=gain, wet_send=0.34)
                prev_f = f
            else:
                prev_f = None
            cur += dur

    # -----------------------------------------------------------------------
    # CYCLE 1: Bars 0-1 (0.0s - 17.6s) — 5+6 quiet intimate floor -> Dorian swell
    # -----------------------------------------------------------------------
    # Bar 0 (0.0-8.8s): piano (p) — delicate Marimba + warm Organ 1; Bass slips in on Fmaj7!
    render_marimba_bar(0, FIG_5_6_BAR1, gain=0.56, brightness=0.86)
    render_organ_anchors(0, ORG_5_6_BAR1, gain=0.46, brightness=0.84)
    render_bass_bar(0, BASS_5_6_BAR1, gain=0.50, skip_first_n=2)  # enters gently on count 6 (F2)!

    # Bar 1 (8.8-17.6s): mp — swelling gently into the Dorian D6/9 sunrise!
    render_marimba_bar(1, FIG_5_6_BAR2, gain=0.68, brightness=1.00)
    render_organ_anchors(1, ORG_5_6_BAR2, gain=0.56, brightness=0.96)
    render_bass_bar(1, BASS_5_6_BAR2, gain=0.62)

    # -----------------------------------------------------------------------
    # CYCLE 2: Bars 2-3 (17.6s - 35.2s) — 5+6 + Tune (growing to emotional crest!)
    # -----------------------------------------------------------------------
    # Bar 2 (17.6-26.4s): mf — Clarinet enters clearly on spacious 5-note Phrase 1
    render_marimba_bar(2, FIG_5_6_BAR1, gain=0.74, brightness=1.04)
    render_organ_anchors(2, ORG_5_6_BAR1, gain=0.64, brightness=1.00)
    render_bass_bar(2, BASS_5_6_BAR1, gain=0.70)
    render_tune_bar(2, TUNE_BAR1, gain=0.98)

    # Airy Wordless Voice halo blooming on Bar 2's Fmaj7 E5 arrival (count 6.0)
    place(synth_voice_note(note_to_freq("E5"), 3.0 * COUNT_SEC, 0.88),
          2 * BAR_SEC + 5.0 * COUNT_SEC, pan=+0.36, gain=0.50, wet_send=0.58)

    # Bar 3 (26.4-35.2s): f BLOOM! Dorian D6/9 sunrise with singing Viola + Voice + bright Clarinet
    render_marimba_bar(3, FIG_5_6_BAR2, gain=0.84, brightness=1.14)
    render_organ_anchors(3, ORG_5_6_BAR2, gain=0.74, brightness=1.14)
    render_bass_bar(3, BASS_5_6_BAR2, gain=0.80)
    render_tune_bar(3, TUNE_BAR2, gain=1.08)

    # Viola enters warmly right on the Dorian D6/9 lift (26.4s) in singing mid-upper harmony!
    place(synth_viola_note(note_to_freq("A4"), 5.0 * COUNT_SEC, 0.90),
          3 * BAR_SEC, pan=-0.52, gain=0.68, wet_send=0.48)
    place(synth_viola_note(note_to_freq("B4"), 6.0 * COUNT_SEC, 0.94),
          3 * BAR_SEC + 5.0 * COUNT_SEC, pan=-0.52, gain=0.70, wet_send=0.48)
    place(synth_voice_note(note_to_freq("E5"), 3.0 * COUNT_SEC, 0.92),
          3 * BAR_SEC + 5.0 * COUNT_SEC, pan=+0.36, gain=0.56, wet_send=0.58)

    # -----------------------------------------------------------------------
    # CYCLE 3: Bars 4-5 (35.2s - 52.8s) — 7+4 misremembered division + Tune
    # Sudden tender drop to mp in Bar 4 so the 7+4 count shift jumps right out!
    # -----------------------------------------------------------------------
    # Bar 4 (35.2-44.0s): mp — Viola & Voice pull back; crisp 7+4 Marimba + Organ anchors + Bass!
    render_marimba_bar(4, FIG_7_4_BAR1, gain=0.70, brightness=1.08)
    render_organ_anchors(4, ORG_7_4_BAR1, gain=0.58, brightness=0.94)
    render_bass_bar(4, BASS_7_4_BAR1, gain=0.76)
    render_tune_bar(4, TUNE_BAR1, gain=0.84)

    # Bar 5 (44.0-52.8s): mp -> mf — stretches Dorian D6/9 for 7 counts (44.0-49.6s), snaps G6/9 at 8!
    render_marimba_bar(5, FIG_7_4_BAR2, gain=0.76, brightness=1.10)
    render_organ_anchors(5, ORG_7_4_BAR2, gain=0.66, brightness=1.02)
    render_bass_bar(5, BASS_7_4_BAR2, gain=0.80)
    render_tune_bar(5, TUNE_BAR2, gain=0.94)

    # Viola quietly underscores the stretched 7-count D6/9 and late 4-count G6/9
    place(synth_viola_note(note_to_freq("F#4"), 7.0 * COUNT_SEC, 0.78),
          5 * BAR_SEC, pan=-0.52, gain=0.52, wet_send=0.50)
    place(synth_viola_note(note_to_freq("G4"), 4.0 * COUNT_SEC, 0.86),
          5 * BAR_SEC + 7.0 * COUNT_SEC, pan=-0.52, gain=0.56, wet_send=0.50)

    # -----------------------------------------------------------------------
    # CODA: 52.8s - 60.8s — Gentle p -> ppp Am9 resolution & open hall tail
    # -----------------------------------------------------------------------
    t_coda = 6 * BAR_SEC  # 52.8 s
    coda_dur = 4.6 * COUNT_SEC
    place(synth_bass_clarinet_note(note_to_freq("A2"), coda_dur, 0.78, fade_out=True),
          t_coda, pan=-0.10, gain=0.58, wet_send=0.35)
    place(synth_organ1_chord(ORG_CHORD_AM9, coda_dur, vel=0.75, brightness=0.95, fade_out=True),
          t_coda, pan=-0.42, gain=0.54, wet_send=0.50)

    # Delicate dying Marimba ripple
    for step_idx, (mn, mv) in enumerate([("A3", 0.68), ("E4", 0.58), ("B4", 0.52), ("C5", 0.44)]):
        place(synth_marimba_note(note_to_freq(mn), 1.4, vel=mv, brightness=0.95),
              t_coda + step_idx * 0.5 * COUNT_SEC, pan=+0.46, gain=0.56, wet_send=0.44)

    # Clarinet resolves gently B4 -> A4 with natural diminuendo; Viola & Voice float softly
    place(synth_clarinet_note(note_to_freq("A4"), coda_dur, 0.80, fade_out=True),
          t_coda, pan=+0.10, gain=0.74, wet_send=0.48)
    place(synth_viola_note(note_to_freq("C4"), coda_dur, 0.72, fade_out=True),
          t_coda, pan=-0.52, gain=0.44, wet_send=0.54)
    place(synth_voice_note(note_to_freq("E5"), coda_dur, 0.70, fade_out=True),
          t_coda + 0.30, pan=+0.36, gain=0.42, wet_send=0.62)

    # -----------------------------------------------------------------------
    # Stereo Room Convolution & Open Mastering
    # -----------------------------------------------------------------------
    ir_l, ir_r = build_room_ir(rt60=1.85)
    rev_l = signal.fftconvolve(wet_bus[:, 0], ir_l, mode="full")[:total_samples]
    rev_r = signal.fftconvolve(wet_bus[:, 1], ir_r, mode="full")[:total_samples]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])

    mix = dry_bus + 0.74 * reverb

    # Clean high-pass at 35 Hz + subtle open air shelf (+0.9 dB above 1.6 kHz)
    mix[:, 0] = butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = high_shelf(mix[:, 1], 1600.0, 0.9)

    # Smooth fade-in (15 ms) and natural room fade-out over final 1.2 s
    fi = int(0.015 * SR)
    fo = int(1.2 * SR)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    # Peak normalize to -1.5 dBFS (zero clipping!)
    peak = np.max(np.abs(mix))
    target_peak = 10.0 ** (-1.5 / 20.0)
    mix = mix * (target_peak / (peak + 1e-12))

    out_dir = os.path.dirname(os.path.abspath(__file__))
    wav_path = os.path.join(out_dir, "laying-out-sketch-v2.wav")
    mp3_path = os.path.join(out_dir, "laying-out-sketch-v2.mp3")

    pcm = np.clip(np.round(mix * 32767.0), -32768, 32767).astype(np.int16)
    wavfile.write(wav_path, SR, pcm)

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
