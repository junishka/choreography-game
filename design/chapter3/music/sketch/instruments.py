#!/usr/bin/env python3
"""
Handcrafted acoustic instrument synthesizers for Chapter 3 (Round Two),
built in the manner of repo/design/gemini-music/sketch/render_laying_out_v2.py
(pure numpy/scipy, no external samples, same A=440 tuning and 44100 Hz rate).

Three pit-band colours new to Chapters 1 and 2:
  1. Warm Pit French Horn (synth_french_horn_note)    — dynamic lip-reed conical brass (G2-A4)
  2. Nylon-String Acoustic Guitar (synth_guitar_note) — physical waveguide plucked string (F2-F#4)
  3. Motor-Off Vibraphone (synth_vibraphone_note)     — tuned aluminium bars & felt damper (F3-B4)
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
if not os.path.exists(BAND_SRC):  # as filed in the repository: design/chapter3/music/sketch
    BAND_SRC = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "gemini-music", "sketch", "render_laying_out_v2.py"))

_spec = importlib.util.spec_from_file_location("band_synth_base", BAND_SRC)
K = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(K)

SR = K.SR


def synth_french_horn_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False, rng=None):
    """
    Warm pit French Horn (concert G2-A4):
    Dynamic pressure-coupled lip-reed brass model (upper partials bloom smoothly
    behind the fundamental and recede on release), conical throat/bell formants,
    burnished brass core with hand-in-bell velvet roll-off, tight embouchure
    attack lock, and quiet breath-column air.
    """
    if rng is None:
        rng = K.RNG

    tail = 0.28
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.035, 0.07) * SR)

    # 1. Pitch contour: crisp human embouchure lock (~25 ms)
    f_curve = np.full(n, freq, dtype=np.float64)
    scoop_n = min(int(0.025 * SR), gate_n // 3)
    ratio = np.linspace(0.0, 1.0, scoop_n)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        dir_s = 1.0 if prev_freq > freq else -1.0
        start_f = freq * (2.0 ** (dir_s * 11.0 / 1200.0))
    else:
        start_f = freq * (2.0 ** (-12.0 / 1200.0))
    f_curve[:scoop_n] = start_f + (freq - start_f) * (0.5 - 0.5 * np.cos(np.pi * ratio))

    # Mostly straight tone with very gentle breath shimmer on long holds
    shimmer_on = np.clip((t - 0.42) / 0.48, 0.0, 1.0)
    shimmer = 4.0 * shimmer_on * np.sin(2.0 * np.pi * 4.35 * t + rng.uniform(0, 6.28))
    drift = 1.5 * np.sin(2.0 * np.pi * 0.68 * t + rng.uniform(0, 6.28))
    f_inst = f_curve * (2.0 ** ((shimmer + drift) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # 2. Breath pressure envelope p(t) + delayed brass brightness p_br(t)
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

    # 3. Conical horn spectrum with burnished brass core (2nd-6th partials)
    horn_weights = [
        (1, 0.92 if freq >= 145.0 else 0.68),
        (2, 1.00),
        (3, 0.84),
        (4, 0.60),
        (5, 0.40),
        (6, 0.24),
        (7, 0.13),
        (8, 0.070),
        (9, 0.036),
        (10, 0.018),
        (11, 0.009),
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

    # 4. Soft tongued lip-puff attack + quiet warm column breath
    puff_n = min(n, int(0.038 * SR))
    puff = K.butter_bandpass(rng.standard_normal(puff_n), 180.0, 820.0, order=2)
    puff_env = np.exp(-np.arange(puff_n) / (0.010 * SR)) * np.minimum(1.0, np.arange(puff_n) / (0.0035 * SR))
    y[:puff_n] += 0.085 * puff * puff_env

    air = K.butter_bandpass(rng.standard_normal(n), 320.0, 1300.0, order=2)
    y += 0.012 * air * (p_t ** 1.1)

    # 5. Conical French Horn Bell Formants
    y = K.butter_highpass(y, 65.0, order=2)
    y = K.peaking_filter(y, 320.0, 1.3, 3.0)    # dark conical warmth
    y = K.peaking_filter(y, 660.0, 1.5, 3.2)    # burnished golden horn bell
    y = K.peaking_filter(y, 1480.0, 1.3, -1.6)  # velvet hand-in-bell damping
    y = K.butter_lowpass(y, 2850.0, order=2)

    hi_tame = 0.90 if freq > 380.0 else 1.0
    reg_comp = np.clip((200.0 / max(freq, 75.0)) ** 0.14, 0.86, 1.18) * hi_tame
    return 0.34 * vel * reg_comp * y


def synth_guitar_note(freq, dur, vel=1.0, damped=True, pluck_pos=0.22, rng=None):
    """
    Fingerpicked nylon-string acoustic guitar (F2-F#4, standard E-A-D-G-B-E):
    Fractional-delay Karplus-Strong physical string waveguide with two coupled
    polarizations, warm finger-flesh pluck-position comb excitation, nylon
    high-frequency damping, spruce soundboard body resonances, and soft palm mute.
    """
    if rng is None:
        rng = K.RNG

    ring_tail = 0.55 if damped else 1.75
    render_dur = max(dur + ring_tail, 1.20)
    n = int(render_dur * SR)

    tau_ring = np.clip(2.45 * (180.0 / max(freq, 65.0)) ** 0.36, 1.00, 3.15)
    lp_a = float(np.clip(0.39 + 0.11 * (freq / 440.0), 0.37, 0.54))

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
        cut_ex = np.clip(1150.0 + 2.2 * f_str, 1250.0, 3300.0)
        ex = K.butter_lowpass(noise, cut_ex, order=2)
        comb_k = max(2, int(round(p_pos * M)))
        ex_comb = ex.copy()
        if comb_k < ex_len:
            ex_comb[comb_k:] -= 0.86 * ex[:-comb_k]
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

    # Warm finger-flesh thud + delicate skin-over-nylon touch
    thud_n = min(n, int(0.018 * SR))
    thud = K.butter_bandpass(rng.standard_normal(thud_n), 95.0, 360.0, order=2)
    thud_env = np.exp(-np.arange(thud_n) / (0.0044 * SR))
    touch = K.butter_bandpass(rng.standard_normal(thud_n), 1100.0, 2600.0, order=2)
    touch_env = np.exp(-np.arange(thud_n) / (0.0022 * SR))
    y[:thud_n] += 0.16 * thud * thud_env + 0.025 * touch * touch_env

    # Fixed Spruce-Top Nylon Guitar Body Resonances
    y = K.butter_highpass(y, 65.0, order=2)
    y = K.peaking_filter(y, 102.0, 2.8, 4.2)    # Helmholtz soundhole air resonance
    y = K.peaking_filter(y, 206.0, 2.4, 4.4)    # main top-plate spruce mode
    y = K.peaking_filter(y, 410.0, 2.0, 2.0)    # cross-grain spruce mode
    y = K.peaking_filter(y, 880.0, 1.5, 1.0)    # warm woody clarity
    y = K.peaking_filter(y, 2300.0, 1.3, -2.6)  # warm nylon roundness
    y = K.butter_lowpass(y, 4000.0, order=2)

    att_n = min(n, int(0.0024 * SR))
    y[:att_n] *= np.linspace(0.0, 1.0, att_n)

    if damped:
        gate_n = int(min(dur, render_dur - 0.12) * SR)
        damp_n = min(n - gate_n, int(0.115 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            mute_n = min(n - gate_n, int(0.018 * SR))
            mute_th = K.butter_bandpass(rng.standard_normal(mute_n), 85.0, 260.0, order=2)
            y[gate_n:gate_n + mute_n] += 0.04 * mute_th * np.exp(-np.arange(mute_n) / (0.005 * SR))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.18 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((200.0 / max(freq, 70.0)) ** 0.16, 0.88, 1.18)
    return 0.52 * vel * reg_comp * y


def synth_vibraphone_note(freq, dur, vel=1.0, damped=True, fade_out=False, rng=None):
    """
    Acoustic motor-off concert vibraphone (F3-B4):
    Tuned aluminium alloy bar modes (1.000, 3.998, 9.94), warm brass resonator
    tube fundamental, soft wound-yarn mallet contact thud + delicate metallic
    kiss, and mechanical felt damper-bar stop when foot pedal lifts.
    """
    if rng is None:
        rng = K.RNG

    tail = 0.45 if (damped and not fade_out) else 2.55
    render_dur = max(dur + tail, 1.45)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    # Pitch-calibrated aluminium sustain (low F#3/G3 ring warm ~3.4s; B4 ~1.9s)
    tau1 = np.clip(2.85 * (260.0 / max(freq, 150.0)) ** 0.42, 1.55, 3.80)
    tau4 = tau1 * 0.24
    tau10 = 0.055

    # Soft yarn-mallet rise (4.2 ms — velvety, zero harsh ping)
    att = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / 0.0042)))

    # Motor off: natural subtle acoustic bar-tube beating (~0.9 Hz)
    beat = 1.0 + 0.016 * np.sin(2.0 * np.pi * (0.85 + rng.uniform(-0.15, 0.15)) * t + rng.uniform(0, 6.28))
    p1 = 1.00 * np.sin(2.0 * np.pi * freq * t) * np.exp(-t / tau1) * beat
    p4 = 0.21 * np.sin(2.0 * np.pi * (3.998 * freq) * t + rng.uniform(0, 0.5)) * np.exp(-t / tau4)
    p10 = 0.042 * np.sin(2.0 * np.pi * (9.94 * freq) * t + rng.uniform(0, 0.5)) * np.exp(-t / tau10)
    y = (p1 + p4 + p10) * att

    # Soft wound-yarn mallet thud + brief metallic bar kiss
    m_n = min(n, int(0.026 * SR))
    thud = K.butter_bandpass(rng.standard_normal(m_n), 280.0, 1150.0, order=2)
    thud_env = np.exp(-np.arange(m_n) / (0.0055 * SR))
    kiss = K.butter_bandpass(rng.standard_normal(m_n), 2200.0, 5600.0, order=2)
    kiss_env = np.exp(-np.arange(m_n) / (0.0030 * SR))
    y[:m_n] += 0.14 * thud * thud_env + 0.032 * kiss * kiss_env

    # Felt damper-bar release (mechanical stop when foot pedal lifts before a rest!)
    if damped and not fade_out:
        gate_n = int(min(dur, render_dur - 0.10) * SR)
        damp_n = min(n - gate_n, int(0.088 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            f_n = min(n - gate_n, int(0.020 * SR))
            felt = K.butter_bandpass(rng.standard_normal(f_n), 140.0, 480.0, order=2)
            y[gate_n:gate_n + f_n] += 0.025 * felt * np.exp(-np.arange(f_n) / (0.005 * SR))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.28 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    y = K.butter_highpass(y, 130.0, order=2)
    y = K.peaking_filter(y, 750.0, 1.0, 1.4)
    y = K.butter_lowpass(y, 6800.0, order=2)
    reg_comp = np.clip((340.0 / max(freq, 160.0)) ** 0.15, 0.85, 1.15)
    return 0.42 * vel * reg_comp * y
