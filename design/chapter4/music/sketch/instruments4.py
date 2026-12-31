#!/usr/bin/env python3
"""
Acoustic instrument makers for Chapter 4 (Mooring, Piet's half — Round One),
built in pure numpy/scipy in the manner of repo/score/samples/make-band.py
and repo/design/gemini-music/sketch/render_laying_out_v2.py (no external samples).

Imports the game's existing band makers (viola, horn, organ, marimba, bass clarinet,
clarinet, room IR) via relative paths to repo/, and defines:
  - synth_viola_remade_note : single-player solo pit viola (C3-G5), remade with fast
                              bow articulation, rosin bite, and authentic viola body
                              resonances to address the sluggish attack and dual-oscillator
                              chorus of the existing band viola (K.synth_viola_note)
  - synth_chime_bar_note    : classroom / pit wooden-box steel chime bars (C4-G5)
  - synth_pizz_cello_note   : thumb-plucked acoustic pit cello (C2-A3)
  - synth_guitar_note       : fingerpicked nylon-string acoustic guitar (E2-E5)
  - synth_bare_foot         : Noor's bare foot put down flat on wooden hall floorboards
  - synth_falling_rope      : heavy 9 m braided hemp rope dropped onto wooden floorboards
"""

import importlib.util
import os
import sys

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
RUN_DIR = os.path.abspath(os.path.join(HERE, "..", ".."))
BAND_SRC = os.path.join(
    RUN_DIR, "repo", "design", "gemini-music", "sketch", "render_laying_out_v2.py"
)

if not os.path.exists(BAND_SRC):  # added from the Mac: where the file is when this folder is filed in design/chapter4/music/sketch/
    BAND_SRC = os.path.abspath(os.path.join(HERE, "..", "..", "..", "gemini-music", "sketch", "render_laying_out_v2.py"))
_spec = importlib.util.spec_from_file_location("band_v2", BAND_SRC)
K = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(K)

SR = K.SR


def synth_horn_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False, rng=None):
    """Exact French horn maker as built into repo/score/samples/make-band.py."""
    if rng is None:
        rng = K.RNG
    tail = 0.28
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.035, 0.07) * SR)

    f_curve = np.full(n, freq, dtype=np.float64)
    scoop_n = min(int(0.025 * SR), gate_n // 3)
    ratio = np.linspace(0.0, 1.0, scoop_n)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        dir_s = 1.0 if prev_freq > freq else -1.0
        start_f = freq * (2.0 ** (dir_s * 11.0 / 1200.0))
    else:
        start_f = freq * (2.0 ** (-12.0 / 1200.0))
    f_curve[:scoop_n] = start_f + (freq - start_f) * (0.5 - 0.5 * np.cos(np.pi * ratio))

    shimmer_on = np.clip((t - 0.42) / 0.48, 0.0, 1.0)
    shimmer = 4.0 * shimmer_on * np.sin(2.0 * np.pi * 4.35 * t + rng.uniform(0, 6.28))
    drift = 1.5 * np.sin(2.0 * np.pi * 0.68 * t + rng.uniform(0, 6.28))
    f_inst = f_curve * (2.0 ** ((shimmer + drift) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    att_sec = 0.072 if dur >= 0.70 else 0.044
    rel_sec = 0.19 if not fade_out else 0.36
    env = np.ones(n)
    att = min(int(att_sec * SR), gate_n // 2)
    rel = min(n - gate_n, int(rel_sec * SR))
    env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / max(att, 1)))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.12), 0.0, 1.0)
    if fade_out:
        breath_curve = 0.96 * (1.0 - 0.85 * (pos ** 1.15))
    elif dur >= 0.7:
        breath_curve = 0.72 + 0.34 * np.sin(np.pi * (pos ** 0.68))
    else:
        breath_curve = 0.84 + 0.18 * np.exp(-t / 0.25)

    p_t = np.clip(env * breath_curve, 0.0, 1.15)
    b_lag, a_lag = signal.butter(1, 15.0 / (0.5 * SR), btype="low")
    p_br = np.clip(signal.lfilter(b_lag, a_lag, p_t), 0.0, 1.15)

    horn_weights = [
        (1, 0.92 if freq >= 145.0 else 0.68), (2, 1.00), (3, 0.84), (4, 0.60),
        (5, 0.40), (6, 0.24), (7, 0.13), (8, 0.070), (9, 0.036), (10, 0.018), (11, 0.009),
    ]
    y = np.zeros(n)
    for h, w in horn_weights:
        hf = h * freq
        if hf >= 0.42 * SR:
            continue
        bell_roll = 1.0 / (1.0 + (hf / 1380.0) ** 2.35)
        if h == 1:
            h_env = p_t ** 0.88
        elif h == 2:
            h_env = (p_t ** 0.62) * (p_br ** 0.45)
        else:
            p_pow = 0.92 + 0.25 * min(h - 2, 6)
            h_env = (p_br ** p_pow) * (env ** 0.58)
        y += w * bell_roll * h_env * np.sin(h * phase + 0.14 * h)

    puff_n = min(n, int(0.038 * SR))
    puff = K.butter_bandpass(rng.standard_normal(puff_n), 180.0, 820.0, order=2)
    puff_env = np.exp(-np.arange(puff_n) / (0.010 * SR)) * np.minimum(1.0, np.arange(puff_n) / (0.0035 * SR))
    y[:puff_n] += 0.085 * puff * puff_env

    air = K.butter_bandpass(rng.standard_normal(n), 320.0, 1300.0, order=2)
    y += 0.012 * air * (p_t ** 1.1)

    y = K.butter_highpass(y, 65.0, order=2)
    y = K.peaking_filter(y, 320.0, 1.3, 3.0)
    y = K.peaking_filter(y, 660.0, 1.5, 3.2)
    y = K.peaking_filter(y, 1480.0, 1.3, -1.6)
    y = K.butter_lowpass(y, 2850.0, order=2)

    hi_tame = 0.90 if freq > 380.0 else 1.0
    reg_comp = np.clip((200.0 / max(freq, 75.0)) ** 0.14, 0.86, 1.18) * hi_tame
    return 0.34 * vel * reg_comp * y


def synth_viola_remade_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False, detached=False, rng=None):
    """
    Single-player solo bowed viola (C3-G5), remade for Chapter 4 foreground playing:
    - Single Helmholtz bowed string (NO two-player chorus detuning)
    - Responsive bow articulation (38 ms on short 1-pulse notes, 55-95 ms on longer notes)
    - Subtle bow-hair rosin attack transient and continuous micro-roughness (alive bow hair)
    - Late-onset single-player finger vibrato (zero vibrato on short 1-pulse notes)
    - Authentic viola wood cavity and body modes (A0 ~232 Hz, B1- ~385 Hz, B1+ ~505 Hz,
      characteristic viola hollow dip around 850 Hz, warm bridge hill around 2100 Hz).
    """
    if rng is None:
        rng = K.RNG

    tail = 0.28 if not fade_out else 0.44
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - (0.045 if detached else 0.020), 0.08) * SR)

    # Subtle natural bow-attack pitch pull + single-player finger intonation drift
    f_curve = np.full(n, freq, dtype=np.float64)
    pull_n = min(int(0.028 * SR), gate_n // 3)
    if pull_n > 4:
        r = np.linspace(0.0, 1.0, pull_n)
        if prev_freq is not None and abs(prev_freq - freq) > 1.0:
            s_dir = 1.0 if prev_freq > freq else -1.0
            f0 = freq * (2.0 ** (s_dir * 8.5 / 1200.0))
        else:
            f0 = freq * (2.0 ** (-7.0 / 1200.0))
        f_curve[:pull_n] = f0 + (freq - f0) * (0.5 - 0.5 * np.cos(np.pi * r))

    # Late-onset organic finger vibrato ONLY on notes longer than ~0.55 s
    if dur >= 0.58:
        vib_delay = 0.26 if dur >= 0.90 else 0.22
        vib_on = np.clip((t - vib_delay) / 0.34, 0.0, 1.0)
        vib_rate = 5.05 + rng.uniform(-0.22, 0.22)
        vib_depth = (13.0 if dur >= 0.90 else 9.0) * (1.0 - 0.35 * float(fade_out))
        vib = vib_depth * vib_on * np.sin(2.0 * np.pi * vib_rate * t + rng.uniform(0, 6.28))
    else:
        vib = np.zeros(n)

    # Tiny organic bow-hand jitter & slow drift (prevents sterile synth tone!)
    slow_drift = K.butter_lowpass(rng.standard_normal(n), 2.5, order=2)
    slow_drift = 2.0 * slow_drift / (np.std(slow_drift) + 1e-9)
    f_inst = f_curve * (2.0 ** ((vib + slow_drift) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # Articulated bow envelope: speaks promptly on short notes, breathes on long notes
    if dur <= 0.45:
        att_sec = 0.036
    elif dur <= 0.85:
        att_sec = 0.056
    else:
        att_sec = 0.088
    rel_sec = 0.14 if not fade_out else 0.36
    if detached:
        rel_sec = 0.095

    env = np.ones(n)
    att = min(int(att_sec * SR), gate_n // 2)
    rel = min(n - gate_n, int(rel_sec * SR))
    if att > 0:
        env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / att))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    # Natural bow-arm speed contour (slight lean into note, expressive decay on fade_out)
    pos = np.clip(t / max(dur, 0.15), 0.0, 1.0)
    if fade_out:
        bow_curve = 0.98 * (1.0 - 0.80 * (pos ** 1.15))
    elif dur >= 0.85:
        bow_curve = 0.78 + 0.28 * np.sin(np.pi * (pos ** 0.72))
    else:
        bow_curve = 0.92 + 0.12 * np.exp(-t / 0.18)

    # Micro-fluctuation in bow pressure (12-26 Hz gentle organic rosin irregularity)
    bow_tex = K.butter_bandpass(rng.standard_normal(n), 8.0, 26.0, order=2)
    bow_tex = 0.035 * bow_tex / (np.std(bow_tex) + 1e-9)
    p_bow = np.clip(env * bow_curve * (1.0 + bow_tex), 0.0, 1.2)

    # Bow-point Helmholtz harmonic series (bowed near ~1/9.5 string length -> organic spectral dips)
    beta = 0.105 + rng.uniform(-0.008, 0.008)
    y = np.zeros(n, dtype=np.float64)
    max_h = min(22, int(0.42 * SR / max(freq, 60.0)))
    # Slight bow-speed brightness envelope: higher partials enter slightly after fundamental
    b_l, a_l = signal.butter(1, 18.0 / (0.5 * SR), btype="low")
    p_hi = np.clip(signal.lfilter(b_l, a_l, p_bow), 0.0, 1.2)

    for h in range(1, max_h + 1):
        hf = h * freq
        # Helmholtz bowed-string weighting with natural bow-contact comb
        comb = abs(np.sinc(h * beta))
        base_w = (1.0 / (h ** 0.96)) * (0.30 + 0.70 * comb)
        # Keep natural bow-hair wood sheen through 3.8 kHz so viola stays unmistakably stringed beside the horn
        warm_roll = 1.0 / (1.0 + (hf / 3750.0) ** 2.1)
        if h <= 2:
            h_env = p_bow ** 0.92
        elif h <= 6:
            h_env = (p_bow ** 0.68) * (p_hi ** 0.40)
        else:
            h_env = (p_hi ** (0.95 + 0.08 * min(h - 6, 8))) * (env ** 0.50)
        ph_off = rng.uniform(0.0, 0.35) if h > 1 else 0.0
        y += base_w * warm_roll * h_env * np.sin(h * phase + ph_off)

    # Real bow-hair rosin attack scrape (short stick-slip bite at note start) + quiet bow hair breath
    bite_n = min(n, int(0.052 * SR))
    bite_noise = K.butter_bandpass(rng.standard_normal(bite_n), 1050.0, 3900.0, order=2)
    bite_env = np.exp(-np.arange(bite_n) / (0.015 * SR)) * np.minimum(1.0, np.arange(bite_n) / (0.0038 * SR))
    y[:bite_n] += 0.072 * bite_noise * bite_env

    rosin = K.butter_bandpass(rng.standard_normal(n), 1450.0, 4800.0, order=2)
    y += 0.022 * rosin * (p_bow ** 1.10)

    # Authentic Viola Spruce/Maple Body Cavity & Bridge Resonances
    y = K.butter_highpass(y, 115.0, order=2)
    y = K.peaking_filter(y, 232.0, 3.6, 4.0)    # A0 f-hole air cavity (gives C3-G3 deep dark richness)
    y = K.peaking_filter(y, 385.0, 3.0, 3.4)    # B1- lower body wood mode
    y = K.peaking_filter(y, 505.0, 2.8, 3.0)    # B1+ upper body wood mode
    y = K.peaking_filter(y, 850.0, 1.8, -2.6)   # characteristic dark hollow viola dip (separates viola from violin!)
    y = K.peaking_filter(y, 1320.0, 1.6, 2.0)   # warm vocal wood presence
    y = K.peaking_filter(y, 2250.0, 1.6, 3.6)   # wooden bridge hill (crisp bowed string identity beside horn!)
    y = K.peaking_filter(y, 3800.0, 1.4, -1.6)  # tame synthetic edge
    y = K.butter_lowpass(y, 5000.0, order=2)

    # Register leveling so C3, D4, A4, E5 sit naturally in one player's hand
    reg_comp = np.clip((300.0 / max(freq, 125.0)) ** 0.16, 0.80, 1.16)
    return 0.34 * vel * reg_comp * y


def synth_chime_bar_note(freq, dur, vel=1.0, damped=False, rng=None):
    """
    Classroom / pit wooden-box resonator chime bar (C4-G5):
    Tuned steel bar over an individual hollow wooden resonator box, struck with
    a medium-soft rubber-tipped wooden beater. Distinct from rosewood marimba
    (bright singing metal sustain) and from concert vibraphone (smaller wooden
    box warmth around 520-950 Hz, crisp beater knock, inharmonic 2.756 bar mode
    ringing briefly on attack before pure fundamental settles).
    """
    if rng is None:
        rng = K.RNG

    tail = 0.30 if damped else 2.20
    render_dur = max(dur + tail, 1.40)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    f_jit = freq * (2.0 ** (rng.uniform(-1.2, 1.2) / 1200.0))
    tau1 = np.clip(1.95 * (440.0 / max(f_jit, 220.0)) ** 0.45, 0.95, 2.55)
    tau2 = tau1 * 0.14
    tau3 = 0.040

    att = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / 0.0028)))
    hi_tame = 0.82 if f_jit > 580.0 else 1.0

    p1 = 1.00 * np.sin(2.0 * np.pi * f_jit * t) * np.exp(-t / tau1)
    p2 = 0.18 * hi_tame * np.sin(2.0 * np.pi * (2.756 * f_jit) * t + rng.uniform(0, 0.6)) * np.exp(-t / tau2)
    p3 = 0.048 * hi_tame * np.sin(2.0 * np.pi * (5.404 * f_jit) * t + rng.uniform(0, 0.6)) * np.exp(-t / tau3)
    p_box = 0.06 * np.sin(2.0 * np.pi * (2.0 * f_jit) * t) * np.exp(-t / (tau1 * 0.35))
    y = (p1 + p2 + p3 + p_box) * att

    m_n = min(n, int(0.024 * SR))
    wood_box = K.butter_bandpass(rng.standard_normal(m_n), 420.0, 1350.0, order=2)
    wood_env = np.exp(-np.arange(m_n) / (0.0048 * SR))
    beater = K.butter_bandpass(rng.standard_normal(m_n), 1800.0, 4800.0, order=2)
    beater_env = np.exp(-np.arange(m_n) / (0.0024 * SR))
    y[:m_n] += 0.16 * wood_box * wood_env + 0.060 * beater * beater_env

    y = K.butter_highpass(y, 200.0, order=2)
    y = K.peaking_filter(y, 620.0, 1.4, 2.2)
    y = K.peaking_filter(y, 2600.0, 1.3, -1.8)
    y = K.butter_lowpass(y, 6800.0, order=2)

    if damped:
        gate_n = int(min(dur, render_dur - 0.10) * SR)
        damp_n = min(n - gate_n, int(0.075 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.24 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((440.0 / max(freq, 220.0)) ** 0.18, 0.80, 1.15)
    return 0.36 * vel * reg_comp * y


def synth_pizz_cello_note(freq, dur, vel=1.0, damped=False, rng=None):
    """
    Thumb-plucked (pizzicato) acoustic pit cello (C2-A3):
    Modal acoustic model of a thick wound gut/steel cello string plucked with
    fleshy fingerpad over the ebony fingerboard (NOT an electric-bass twang!).
    Features:
    - Real tension-relaxation downward pitch bloom (~9 cents sharp settling in 42 ms)
    - Rapid upper-harmonic damping (harmonics > 350 Hz vanish in 50-110 ms, leaving
      the round dark wooden fundamental + 2nd harmonic blooming for 0.7-1.25 s)
    - Warm fingerboard/thumb-flesh attack thud (zero metallic click)
    - Fixed cello spruce/maple body modes (A0 ~66 Hz, B1- ~128 Hz, B1+ ~180 Hz).
    """
    if rng is None:
        rng = K.RNG

    # Natural acoustic pizzicato cello decay (shorter and woodier than bass guitar!)
    tau1 = np.clip(1.05 * (110.0 / max(freq, 62.0)) ** 0.42, 0.52, 1.38)
    render_dur = max(dur + 0.55, tau1 * 2.8, 1.35)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    # Real plucked thick cello string: finger stretch starts ~9 cents sharp, relaxes in 42 ms
    f_jit = freq * (2.0 ** (rng.uniform(-1.5, 1.5) / 1200.0))
    stretch_cents = 9.5 * np.exp(-t / 0.042)
    f_inst = f_jit * (2.0 ** (stretch_cents / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # Soft fleshy thumb release (7 ms bloom, zero harsh pick click)
    att = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / 0.0075)))

    # Pluck over fingerboard (~1/4 of string length -> very round fundamental, weak 4th/8th)
    p_pos = 0.24 + rng.uniform(-0.02, 0.02)
    y = np.zeros(n, dtype=np.float64)
    # Only first 9 partials matter for warm flesh-plucked cello; higher ones die almost immediately
    for h in range(1, 10):
        hf = h * f_jit
        if hf > 2200.0:
            continue
        # Soft-finger pluck spectrum drops faster than 1/h^2, strongly favoring h=1,2,3
        comb = abs(np.sin(np.pi * h * p_pos))
        w = (1.0 / (h ** 1.65)) * (0.35 + 0.65 * comb)
        if h == 1:
            w = 1.05
        elif h == 2:
            w *= 1.15  # cello A0/B1 wood strongly reinforces 2nd harmonic on C2-G2
        # Steep frequency-dependent string damping -> dark wooden bloom!
        tau_h = tau1 / (1.0 + 0.72 * ((h - 1) ** 1.65))
        # Subtle sympathetic beat on h=1,2 from coupled spruce top-plate
        ph_h = rng.uniform(0.0, 0.5) if h > 1 else 0.0
        y += w * np.sin(h * phase + ph_h) * np.exp(-t / tau_h)

    y *= att

    # Warm woody cello body resonance bloom (f-hole air + spruce plate thump on pluck)
    thud_n = min(n, int(0.045 * SR))
    tt = np.arange(thud_n) / SR
    flesh = K.butter_bandpass(rng.standard_normal(thud_n), 75.0, 290.0, order=2)
    flesh_env = np.exp(-tt / 0.011) * np.minimum(1.0, tt / 0.0025)
    ebony = K.butter_bandpass(rng.standard_normal(thud_n), 320.0, 980.0, order=2)
    ebony_env = np.exp(-tt / 0.0055) * np.minimum(1.0, tt / 0.0018)
    y[:thud_n] += 0.28 * flesh * flesh_env + 0.075 * ebony * ebony_env

    # Fixed Acoustic Cello Spruce/Maple Cavity Formants
    y = K.butter_highpass(y, 52.0, order=2)
    y = K.peaking_filter(y, 66.0, 2.4, 3.8)     # A0 f-hole air cavity
    y = K.peaking_filter(y, 128.0, 2.4, 4.6)    # B1- main cello wood mode
    y = K.peaking_filter(y, 182.0, 2.2, 3.6)    # B1+ upper body wood mode
    y = K.peaking_filter(y, 310.0, 1.8, 1.8)    # chest warmth
    y = K.peaking_filter(y, 620.0, 1.4, -3.2)   # remove nasal electric-bass mid honk
    y = K.butter_lowpass(y, 1650.0, order=2)    # pure acoustic wood warmth

    if damped:
        gate_n = int(min(dur, render_dur - 0.14) * SR)
        damp_n = min(n - gate_n, int(0.14 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.18 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((115.0 / max(freq, 62.0)) ** 0.14, 0.86, 1.18)
    return 0.52 * vel * reg_comp * y


def synth_guitar_note(freq, dur, vel=1.0, damped=False, pluck_pos=0.23, rng=None):
    """
    Fingerpicked nylon-string acoustic guitar (E2-E5):
    Fractional-delay waveguide with two coupled polarizations, warm finger-flesh
    excitation (warmer on low wound nylon bass strings E2-D3), spruce soundboard
    resonances, and optional gentle palm damping.
    """
    if rng is None:
        rng = K.RNG

    ring_tail = 0.55 if damped else 1.85
    render_dur = max(dur + ring_tail, 1.25)
    n = int(render_dur * SR)

    tau_ring = np.clip(2.40 * (180.0 / max(freq, 65.0)) ** 0.36, 1.00, 3.10)
    lp_a = float(np.clip(0.41 + 0.11 * (freq / 440.0), 0.39, 0.55))

    def run_string(f_str, p_pos):
        exact_delay = SR / f_str - lp_a
        M = int(np.floor(exact_delay))
        frac = exact_delay - M
        if frac < 0.08:
            M -= 1
            frac += 1.0
        ap_c = (1.0 - frac) / (1.0 + frac)
        g_loop = float(np.exp(-1.0 / (f_str * tau_ring)))

        ex_len = M + 4
        noise = rng.standard_normal(ex_len)
        # Warmer excitation on low wound nylon strings E2-D3 (eliminates steel-string twang!)
        if f_str < 155.0:
            cut_ex = np.clip(620.0 + 2.4 * f_str, 780.0, 1100.0)
        else:
            cut_ex = np.clip(1050.0 + 2.1 * f_str, 1150.0, 3100.0)
        ex = K.butter_lowpass(noise, cut_ex, order=2)
        comb_k = max(2, int(round(p_pos * M)))
        ex_comb = ex.copy()
        if comb_k < ex_len:
            ex_comb[comb_k:] -= 0.85 * ex[:-comb_k]
        ex_comb -= np.mean(ex_comb)
        ex_comb /= (np.sqrt(np.mean(ex_comb ** 2)) + 1e-9)

        y_s = np.zeros(n, dtype=np.float64)
        b_lp = np.array([g_loop * (1.0 - lp_a), g_loop * lp_a], dtype=np.float64)
        b_ap = np.array([ap_c, 1.0], dtype=np.float64)
        a_ap = np.array([1.0, ap_c], dtype=np.float64)
        b_tot = np.convolve(b_lp, b_ap)
        a_tot = a_ap
        zi = np.zeros(max(len(a_tot), len(b_tot)) - 1, dtype=np.float64)

        cur_blk = ex_comb[:M].copy()
        y_s[:min(M, n)] = cur_blk[:min(M, n)]
        pos_i = M
        while pos_i < n:
            nxt, zi = signal.lfilter(b_tot, a_tot, cur_blk, zi=zi)
            take = min(M, n - pos_i)
            y_s[pos_i:pos_i + take] = nxt[:take]
            cur_blk = nxt
            pos_i += M
        return y_s

    s1 = run_string(freq, pluck_pos)
    s2 = run_string(freq * (2.0 ** (0.40 / 1200.0)), pluck_pos * 1.14)
    y = 0.68 * s1 + 0.32 * s2

    thud_n = min(n, int(0.018 * SR))
    thud = K.butter_bandpass(rng.standard_normal(thud_n), 95.0, 340.0, order=2)
    thud_env = np.exp(-np.arange(thud_n) / (0.0046 * SR))
    touch = K.butter_bandpass(rng.standard_normal(thud_n), 950.0, 2300.0, order=2)
    touch_env = np.exp(-np.arange(thud_n) / (0.0022 * SR))
    y[:thud_n] += 0.16 * thud * thud_env + 0.020 * touch * touch_env

    y = K.butter_highpass(y, 65.0, order=2)
    y = K.peaking_filter(y, 102.0, 2.8, 4.2)
    y = K.peaking_filter(y, 206.0, 2.4, 4.4)
    y = K.peaking_filter(y, 410.0, 2.0, 2.0)
    y = K.peaking_filter(y, 880.0, 1.5, 1.0)
    y = K.peaking_filter(y, 2300.0, 1.3, -2.6)
    y = K.butter_lowpass(y, 3800.0, order=2)

    att_n = min(n, int(0.0028 * SR))
    y[:att_n] *= np.linspace(0.0, 1.0, att_n)

    if damped:
        gate_n = int(min(dur, render_dur - 0.12) * SR)
        damp_n = min(n - gate_n, int(0.12 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            mute_n = min(n - gate_n, int(0.018 * SR))
            mute_th = K.butter_bandpass(rng.standard_normal(mute_n), 85.0, 260.0, order=2)
            y[gate_n:gate_n + mute_n] += 0.04 * mute_th * np.exp(-np.arange(mute_n) / (0.005 * SR))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.20 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((200.0 / max(freq, 70.0)) ** 0.16, 0.88, 1.18)
    return 0.52 * vel * reg_comp * y


def synth_bare_foot(rng, level=1.0, variation=0.0):
    """
    Noor's bare foot put down flat on varnished wooden school-hall floorboards:
    ZERO resonant drum/tom-tom pitch! Instead:
      1. Flat bare-sole skin slap on varnished wood (dry crisp 420-2600 Hz burst
         in two micro-impacts 5.5 ms apart — ball + heel flat — clearly heard over the band).
      2. Heavily damped hollow sprung-floorboard thud (broadband 65-210 Hz wooden cavity
         knock with 16 ms decay — dry wood weight, NOT a pitched sine kick drum!).
      3. Tiny floorboard wood-knock transient (220-520 Hz, 10 ms).
    """
    dur = 0.24
    n = int(dur * SR)
    t = np.arange(n) / SR
    v = 1.0 + 0.04 * variation

    # 1. Dry heavily damped hollow floorboard thud (broadband wood cavity, NO ringing drum sine!)
    cav_lo = K.butter_bandpass(rng.standard_normal(n), 62.0 * v, 195.0 * v, order=2)
    cav_lo *= 1.05 * np.exp(-t / 0.017)
    # Very brief sub-board deflection pulse (12 ms decay so it has weight without pitch!)
    board_impulse = 0.42 * np.sin(2.0 * np.pi * (86.0 * v) * t) * np.exp(-t / 0.012)
    # Hollow pine board knock
    wood_knock = K.butter_bandpass(rng.standard_normal(n), 210.0 * v, 540.0 * v, order=2)
    wood_knock *= 0.88 * np.exp(-t / 0.011)

    # 2. Unmistakable flat bare-skin sole slap on varnished wood (heel + forefoot landing flat 5.5 ms apart!)
    slap = np.zeros(n)
    for dt_s, amp_s, tau_s in [(0.000, 1.00, 0.0075), (0.0055, 0.72, 0.0095)]:
        i0 = int(dt_s * SR)
        m_n = min(n - i0, int(0.050 * SR))
        if m_n > 12:
            tt = np.arange(m_n) / SR
            s_mid = K.butter_bandpass(rng.standard_normal(m_n), 520.0, 2100.0, order=2)
            s_hi = K.butter_bandpass(rng.standard_normal(m_n), 1900.0, 4400.0, order=2)
            slap[i0:i0 + m_n] += amp_s * (0.85 * s_mid + 0.34 * s_hi) * np.exp(-tt / tau_s)

    att = np.minimum(1.0, t / 0.0014)
    y = (cav_lo + board_impulse + wood_knock + slap) * att
    y = K.butter_highpass(y, 48.0, order=2)
    y = K.peaking_filter(y, 920.0, 1.3, 2.5)    # crisp skin-on-wood presence
    y = K.butter_lowpass(y, 4600.0, order=2)
    y /= (np.max(np.abs(y)) + 1e-9)
    return 0.80 * level * y


def synth_falling_rope(rng, level=1.0, variation=0.0):
    """
    Heavy 9 m braided hemp/manila rope dropped from waist height onto wooden
    hall floorboards (replaces Noor's bare foot on pulse 1 of remade forms):
    ZERO pitched drum thump! Built as an unmistakable 0.54 s uneven cascade of
    heavy soft hemp coils striking and slithering across varnished boards:
    near coil hits -> heavy middle sag drops -> trailing coils ripple and flop ->
    dry braided hemp rustle settles on wood. Softer and duller than the bare foot.
    """
    dur = 0.78
    n = int(dur * SR)
    t = np.arange(n) / SR
    v = 1.0 + 0.04 * variation
    y = np.zeros(n, dtype=np.float64)

    # 7 staggered coil impacts spread clearly over 0.52 s so the listener HEARS a length of rope landing!
    coils = [
        (0.000, 0.58, 120.0, 380.0, 0.013, 0.016),  # first bend hits wood
        (0.068, 0.44, 140.0, 460.0, 0.011, 0.014),  # side coil taps
        (0.132, 0.96,  82.0, 300.0, 0.018, 0.022),  # heavy middle sag lands ("whump")
        (0.215, 0.72, 105.0, 360.0, 0.015, 0.019),  # second heavy loop flops
        (0.308, 0.50, 130.0, 440.0, 0.013, 0.016),  # mid-tail ripple
        (0.405, 0.34, 155.0, 520.0, 0.011, 0.014),  # light trailing coil
        (0.495, 0.20, 180.0, 620.0, 0.009, 0.012),  # final end whips down
    ]
    for dt_c, amp_c, f_lo, f_hi, tau_b, tau_f in coils:
        i0 = int(dt_c * SR)
        m_n = min(n - i0, int(0.16 * SR))
        if m_n < 20:
            continue
        tt = np.arange(m_n) / SR
        att_c = np.minimum(1.0, tt / 0.0038)
        # Soft dull weighted board thud (strictly broadband noise, ZERO resonant drum sine!)
        wood_dull = K.butter_bandpass(rng.standard_normal(m_n), f_lo * v, f_hi * v, order=2) * np.exp(-tt / tau_b)
        # Dry braided hemp fiber slap against varnished floorboards
        hemp_slap = K.butter_bandpass(rng.standard_normal(m_n), 480.0, 1850.0, order=2) * np.exp(-tt / tau_f)
        # Very soft bristle tick
        fiber_hi = K.butter_bandpass(rng.standard_normal(m_n), 1850.0, 3600.0, order=2) * np.exp(-tt / (tau_f * 0.55))
        y[i0:i0 + m_n] += amp_c * att_c * (0.95 * wood_dull + 0.58 * hemp_slap + 0.16 * fiber_hi)

    # Dry braided hemp slither across floorboards as slack coils slide and settle (0.04 to 0.62 s)
    sl_env = np.clip((t - 0.04) / 0.08, 0.0, 1.0) * np.exp(-np.maximum(0.0, t - 0.20) / 0.18)
    slither = K.butter_bandpass(rng.standard_normal(n), 620.0, 2600.0, order=2)
    y += 0.16 * slither * sl_env

    y = K.butter_highpass(y, 55.0, order=2)
    y = K.butter_lowpass(y, 3500.0, order=2)
    y /= (np.max(np.abs(y)) + 1e-9)
    return 0.36 * level * y
