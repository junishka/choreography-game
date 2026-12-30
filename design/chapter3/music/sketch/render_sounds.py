#!/usr/bin/env python3
"""
Synthesizes the two non-musical sounds of Chapter 3:
  - horn.mp3 : A container ship's air horn, near, heard once on the wet quay
               ("A ship sounds its horn, and Noor is already on the ladder").
  - hum.mp3  : Berit humming on the way home, 4.0 s, no words, under her breath,
               mouth closed, on the solo's additive count (1 | 1 2 | 1 2 3) at
               150 pulses/minute (0.4 s per pulse), one steady pitch (A3, 220 Hz),
               not the tune.

Pure numpy/scipy + ffmpeg. Run from inside out/sketch/:
    python3 render_sounds.py
"""

import os
import re
import subprocess
import numpy as np
from scipy import signal

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))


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


def resonant_formant(x, freq, bw):
    r = np.exp(-np.pi * bw / SR)
    w0 = 2.0 * np.pi * freq / SR
    b = np.array([1.0 - r, 0.0, -(1.0 - r)])
    a = np.array([1.0, -2.0 * r * np.cos(w0), r * r])
    return signal.lfilter(b, a, x)


def notch_filter(x, freq, q):
    w0 = 2.0 * np.pi * freq / SR
    alpha = np.sin(w0) / (2.0 * q)
    b0 = 1.0
    b1 = -2.0 * np.cos(w0)
    b2 = 1.0
    a0 = 1.0 + alpha
    a1 = -2.0 * np.cos(w0)
    a2 = 1.0 - alpha
    return signal.lfilter(np.array([b0, b1, b2]) / a0, np.array([1.0, a1 / a0, a2 / a0]), x)


def measure_lufs(mix):
    proc = subprocess.run(
        [
            "ffmpeg",
            "-nostats",
            "-hide_banner",
            "-f",
            "f32le",
            "-ar",
            str(SR),
            "-ac",
            "2",
            "-i",
            "-",
            "-af",
            "ebur128",
            "-f",
            "null",
            "-",
        ],
        input=mix.astype("<f4").tobytes(),
        capture_output=True,
        check=True,
    )
    stderr = proc.stderr.decode("utf-8", errors="replace")
    found = re.findall(r"I:\s+(-?[\d.]+)\s+LUFS", stderr)
    return float(found[-1])


def save_mp3_lufs(stereo, path, target_lufs, max_peak_db=-2.0):
    cur_lufs = measure_lufs(stereo)
    scaled = stereo * (10.0 ** ((target_lufs - cur_lufs) / 20.0))
    peak = float(np.max(np.abs(scaled))) + 1e-12
    max_peak = 10.0 ** (max_peak_db / 20.0)
    if peak > max_peak:
        scaled = scaled * (max_peak / peak)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "f32le",
            "-ar",
            str(SR),
            "-ac",
            "2",
            "-i",
            "-",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            path,
        ],
        input=scaled.astype("<f4").tobytes(),
        check=True,
    )
    lufs = measure_lufs(scaled)
    pk = float(np.max(np.abs(scaled)))
    print(f"Wrote {path} | dur={len(scaled)/SR:.2f}s | LUFS={lufs:.2f} | peak={pk:.3f} ({20*np.log10(pk):.2f} dBFS)")


def build_harbour_ir(dur=2.6, seed=710):
    """Wide wet-quay stereo reflections: concrete wall slap + long diffuse water decay."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n) / SR
    ir_l = np.zeros(n)
    ir_r = np.zeros(n)

    # Distinct warehouse / crane-leg / water-surface reflections
    slaps_l = [(0.085, 0.34), (0.165, -0.26), (0.295, 0.21), (0.47, -0.15), (0.71, 0.10)]
    slaps_r = [(0.102, 0.31), (0.190, -0.24), (0.330, 0.19), (0.52, -0.14), (0.78, 0.09)]
    for dt, g in slaps_l:
        ir_l[int(dt * SR)] += g
    for dt, g in slaps_r:
        ir_r[int(dt * SR)] += g

    nl = rng.standard_normal(n)
    nr = rng.standard_normal(n)
    onset = np.clip((t - 0.06) / 0.12, 0.0, 1.0)
    tail_l = onset * butter_bandpass(nl, 80.0, 900.0, 2) * np.exp(-t / 0.72)
    tail_r = onset * butter_bandpass(nr, 80.0, 900.0, 2) * np.exp(-t / 0.75)

    ir_l = butter_lowpass(ir_l, 1200.0, 2) + 0.22 * tail_l
    ir_r = butter_lowpass(ir_r, 1200.0, 2) + 0.22 * tail_r
    norm = np.sqrt(0.5 * (np.sum(ir_l ** 2) + np.sum(ir_r ** 2))) + 1e-12
    return ir_l / norm, ir_r / norm


def render_horn():
    """
    A container ship's deep pneumatic horn, near, heard once on the quay.
    Primary diaphragm fundamental: 95.5 Hz (between F#2 and G2, outside A=440 tuning
    so it reads as the harbour itself, not the band), paired with a softer second
    chime horn at 120.2 Hz (~slightly narrow major third above, rough beating).
    Blast ~2.35 s + ~2.65 s wet harbour echo tail = 5.0 s.
    """
    rng = np.random.default_rng(701)
    total_sec = 5.0
    n = int(total_sec * SR)
    t = np.arange(n) / SR

    # Horn blast window: valve opens at 0.08 s, shuts at 2.42 s
    t0 = 0.08
    t1 = 2.42
    on = np.clip((t - t0) / 0.18, 0.0, 1.0)
    att = 0.5 * (1.0 - np.cos(np.pi * on))
    off = np.clip((t - t1) / 0.34, 0.0, 1.0)
    rel = 0.5 * (1.0 + np.cos(np.pi * off))
    gate = np.where(t < t0, 0.0, np.where(t < t1, att, rel))

    # Air pressure pitch scoop up on start (+42 cents rise) and sag on valve shut (-55 cents drop)
    scoop_up = -0.025 * np.exp(-np.maximum(0.0, t - t0) / 0.14)
    sag_down = np.where(t > t1, -0.032 * np.clip((t - t1) / 0.32, 0.0, 1.0), 0.0)
    # Slow unsteady air turbulence
    flutter = 0.0022 * np.sin(2.0 * np.pi * 3.1 * t) + 0.0014 * butter_lowpass(rng.standard_normal(n), 8.0, 2)
    pitch_mult = 1.0 + scoop_up + sag_down + flutter

    def diaphragm_pipe(base_f, amp_scale, ph_seed):
        r2 = np.random.default_rng(ph_seed)
        inst_f = base_f * pitch_mult
        phase = 2.0 * np.pi * np.cumsum(inst_f) / SR
        # Brassy metal-diaphragm spectrum with strong low-mid bite (2nd-5th partials)
        partials = [
            (1.000, 1.00),
            (2.001, 0.86),
            (3.004, 0.72),
            (4.009, 0.56),
            (5.016, 0.36),
            (6.025, 0.22),
            (7.036, 0.13),
            (8.050, 0.07),
            (9.070, 0.04),
        ]
        y = np.zeros(n)
        for mult, amp in partials:
            # Higher partials bloom slightly slower as air pressure saturates the brass bell
            bloom = np.clip((t - t0) / (0.12 + 0.025 * mult), 0.0, 1.0)
            y += amp * bloom * np.sin(mult * phase + r2.uniform(0, 2 * np.pi))
        # Subtle brassy nonlinear warmth
        y = np.tanh(1.35 * y) / 1.35
        return amp_scale * y

    pipe1 = diaphragm_pipe(95.5, 1.00, 702)
    pipe2 = diaphragm_pipe(96.3, 0.32, 703)   # twin diaphragm slight beat (~0.8 Hz)
    pipe3 = diaphragm_pipe(120.2, 0.38, 704)  # secondary ship chime horn

    raw = (pipe1 + pipe2 + pipe3) * gate

    # Compressed-air valve burst and continuous throat rush
    valve_env = np.where(t >= t0, np.exp(-np.maximum(0.0, t - t0) / 0.16), 0.0)
    air_rush = butter_bandpass(rng.standard_normal(n), 280.0, 1650.0, 2) * (0.18 * valve_env + 0.055 * gate)

    # Horn bell resonance shaping (big warm chest at 180-520 Hz, rolling off harsh high fizz)
    bell = raw + air_rush
    bell = butter_highpass(bell, 55.0, 2)
    bell = butter_lowpass(bell, 1250.0, 2)
    bell += 0.30 * resonant_formant(raw, 285.0, 85.0)
    bell += 0.20 * resonant_formant(raw, 540.0, 130.0)

    # Place slightly off-centre left (harbour side of the quay) + wide wet harbour echo
    ir_l, ir_r = build_harbour_ir(2.6, seed=710)
    dry_l = bell * 0.72
    dry_r = bell * 0.56
    wet_l = signal.fftconvolve(bell, ir_l, mode="full")[:n]
    wet_r = signal.fftconvolve(bell, ir_r, mode="full")[:n]

    # Very subtle night-quay rain/water floor so the sound lives outdoors
    quay_air_l = butter_lowpass(rng.standard_normal(n), 240.0, 2) * 0.004
    quay_air_r = butter_lowpass(rng.standard_normal(n), 240.0, 2) * 0.004

    stereo = np.column_stack([
        dry_l + 0.78 * wet_l + quay_air_l,
        dry_r + 0.78 * wet_r + quay_air_r,
    ])

    # Clean edges
    fi = int(0.02 * SR)
    fo = int(0.45 * SR)
    stereo[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    stereo[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    # Near, weighty ship horn sitting ~1 dB above the band without blasting
    save_mp3_lufs(stereo, os.path.join(HERE, "horn.mp3"), target_lufs=-18.2, max_peak_db=-2.5)


def synth_hum_group(rng, base_freq, count_pulses, pulse_sec=0.4, final_group=False):
    """
    One continuous closed-mouth ('mm') breath group of `count_pulses` pulses
    (1, 2, or 3 pulses) on a single steady pitch with soft chest-pulse re-articulation,
    warm low nasal murmur resonance, oral antiformant notch, and natural breath/pitch contour.
    """
    tail_extra = 0.34 if final_group else 0.14
    dur = count_pulses * pulse_sec + tail_extra
    n = int(dur * SR)
    t = np.arange(n) / SR
    body_dur = count_pulses * pulse_sec - (0.01 if final_group else 0.05)

    # Natural pitch trajectory: soft upward settle on entry, subtle micro-drift, gentle release sag
    scoop = -0.014 * np.exp(-t / 0.065)
    sag = -0.010 * np.clip((t - (body_dur - 0.12)) / 0.20, 0.0, 1.0)
    drift = 0.0022 * butter_lowpass(rng.standard_normal(n), 3.5, 2)
    vib_on = np.clip((t - 0.42) / 0.40, 0.0, 1.0)
    vib = 0.0032 * vib_on * np.sin(2.0 * np.pi * 4.8 * t + rng.uniform(0, 6.28))
    f_inst = base_freq * (1.0 + scoop + sag + drift + vib)
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # Closed-lips soft glottal spectrum: warm dominant fundamental + gentle 2nd, steep upper roll-off
    glottal = np.zeros(n)
    harmonics = [
        (1, 1.00),
        (2, 0.32),
        (3, 0.095),
        (4, 0.032),
        (5, 0.012),
    ]
    for h, amp in harmonics:
        glottal += amp * np.sin(h * phase)

    # Faint soft nostril air (subliminal, never hissy)
    breath = butter_bandpass(rng.standard_normal(n), 500.0, 1600.0, 2) * 0.0055
    src = glottal + breath

    # Closed-mouth nasal murmur [m]: broad warm N1 (~250 Hz), oral cavity antiresonance (~820 Hz),
    # faint N2 (~1150 Hz), smooth warm low-pass at 1050 Hz (lips shut!)
    n1 = resonant_formant(src, 255.0, 95.0)
    n2 = resonant_formant(src, 1150.0, 190.0)
    murmur = 0.68 * n1 + 0.06 * n2 + 0.38 * butter_lowpass(src, 380.0, 2)
    murmur = notch_filter(murmur, 820.0, 2.0)
    murmur = butter_lowpass(murmur, 1050.0, 2)

    # Soft human attack and fade
    env = np.ones(n)
    att = int(0.085 * SR)
    gate_end = int(body_dur * SR)
    rel = min(n - gate_end, int((0.26 if final_group else 0.12) * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_end < n:
        env[gate_end:gate_end + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_end + rel:] = 0.0

    # Gentle chest-pulse re-articulation ("mm - mm - mm") inside connected breath groups
    pulse_mod = np.ones(n)
    if count_pulses > 1:
        for k in range(count_pulses):
            c_t = k * pulse_sec
            if k > 0:
                dip = np.exp(-((t - (c_t - 0.03)) / 0.055) ** 2)
                pulse_mod *= (1.0 - 0.54 * dip)
            lift = np.exp(-((t - (c_t + 0.08)) / 0.12) ** 2)
            pulse_mod *= (1.0 + 0.14 * lift)

    breath_arc = 1.0 - (0.24 if final_group else 0.14) * np.clip(t / max(body_dur, 0.1), 0.0, 1.0)
    return murmur * env * pulse_mod * breath_arc


def synth_soft_nasal_inbreath(rng, dur=0.18):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = butter_bandpass(rng.standard_normal(n), 550.0, 1500.0, 2)
    env = np.sin(np.pi * t / dur) ** 1.6
    return 0.005 * noise * env


def render_hum():
    """
    Berit humming on the way home along the quay: 4.0 s, no words, under her breath,
    mouth shut, on A3 (220 Hz) — the solo's count: 1 (rest) | 1, 2 (rest) | 1, 2, 3 (breath).
    Exact 0.4 s pulse grid (150 pulses/minute):
      0.12 s : "1"         (0.12 - 0.52 s)
      0.52 s : 1 pulse rest
      0.92 s : "1, 2"      (0.92 - 1.72 s)
      1.72 s : 1 pulse rest
      2.12 s : "1, 2, 3"   (2.12 - 3.32 s, soft fading breath tail to 4.00 s)
    """
    rng = np.random.default_rng(808)
    total_sec = 4.0
    n = int(total_sec * SR)
    mono = np.zeros(n, dtype=np.float64)

    def add_at(x, start_s, gain=1.0):
        s0 = int(round(start_s * SR))
        s1 = min(n, s0 + len(x))
        if s1 > s0:
            mono[s0:s1] += x[:s1 - s0] * gain

    pulse = 0.4
    f0 = 220.0  # A3: one octave below short-count's A4 (440 Hz), quiet female humming register

    # Group 1: "one"
    add_at(synth_hum_group(rng, f0 * 0.998, 1, pulse), 0.12, gain=0.88)
    add_at(synth_soft_nasal_inbreath(rng, 0.18), 0.66, gain=0.70)
    # Group 2: "one, two"
    add_at(synth_hum_group(rng, f0 * 1.000, 2, pulse), 0.92, gain=0.95)
    add_at(synth_soft_nasal_inbreath(rng, 0.18), 1.86, gain=0.75)
    # Group 3: "one, two, three"
    add_at(synth_hum_group(rng, f0 * 1.001, 3, pulse, final_group=True), 2.12, gain=1.00)

    # Very intimate outdoor night air (close, dry, faint cool quay air)
    delay_s = int(0.011 * SR)
    air_l = butter_lowpass(rng.standard_normal(n), 280.0, 2) * 0.0014
    air_r = butter_lowpass(rng.standard_normal(n), 280.0, 2) * 0.0014

    refl_l = np.zeros(n)
    refl_r = np.zeros(n)
    refl_l[delay_s:] = 0.05 * butter_lowpass(mono[:-delay_s], 900.0, 2)
    refl_r[delay_s + 70:] = 0.05 * butter_lowpass(mono[:-(delay_s + 70)], 900.0, 2)

    stereo = np.column_stack([
        0.96 * mono + refl_l + air_l,
        0.92 * mono + refl_r + air_r,
    ])

    fi = int(0.02 * SR)
    fo = int(0.32 * SR)
    stereo[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    stereo[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    # Quiet, intimate "under her breath" (~-26.5 LUFS, ~7 dB softer than the band)
    save_mp3_lufs(stereo, os.path.join(HERE, "hum.mp3"), target_lufs=-26.5, max_peak_db=-12.0)


if __name__ == "__main__":
    render_horn()
    render_hum()
