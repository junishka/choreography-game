#!/usr/bin/env python3
"""
Acoustic voice, pit-instrument, and human-breath makers for Chapter 5 (Ebb),
built in pure numpy/scipy in the manner of repo/score/samples/make-band.py
and repo/design/gemini-music/sketch/render_laying_out_v2.py (no external samples).

Reads only:
  - ../repo/design/gemini-music/sketch/render_laying_out_v2.py (band room IR, filters,
    note_to_freq, existing band voice, marimba, clarinet)

Defines:
  - synth_voice_remade_note : single human woman's closed/half-closed hum (E3-E4),
                              single glottal source with natural period micro-jitter,
                              shimmer, nasal anti-formant notch (eliminating 'ooh'
                              vowel synthesis), soft breath-before-tone onset, and
                              gradual thinning over a 5-pulse exhale; parameterized
                              subtly for Sunniva (51) and Berit (44) for ebb-remade
  - synth_harp_note         : acoustic pit lever harp (C3-G5)
  - synth_alto_flute_note   : wooden/low pit alto flute (G3-G5)
  - synth_bowed_cello_note  : single bowed acoustic pit cello (C2-A3)
  - synth_pizz_cello_note   : thumb-plucked acoustic pit cello (C2-A3, from Chapter 4 T)
  - synth_human_breath      : physical aerodynamic breath (Berit, Sunniva, six porters)
  - synth_first_breath_cry  : newborn's first gasp and raw cry behind a hospital door
"""

import importlib.util
import os
import sys

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
RUN_DIR = os.path.abspath(os.path.join(HERE, ".."))
BAND_SRC = os.path.join(
    RUN_DIR, "repo", "design", "gemini-music", "sketch", "render_laying_out_v2.py"
)

_spec = importlib.util.spec_from_file_location("band_v2", BAND_SRC)
K = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(K)

SR = K.SR


def notch_filter(x, f0, q, gain_db):
    """Peaking/notch biquad filter (uses K.peaking_filter with negative gain_db)."""
    return K.peaking_filter(x, f0, q, gain_db)


def synth_voice_remade_note(
    freq,
    dur,
    vel=1.0,
    prev_freq=None,
    role="sunniva",
    low_held=False,
    rng=None,
):
    """
    Single woman's quiet closed-mouth / half-closed chest-nasal hum (E3-E4):
      - Strictly ONE vocal tract (no chorus, no group of voices, no showy vibrato).
      - Asymmetric soft-glottal harmonic source with real vocal-fold micro-jitter,
        slow organic pitch wander (+/-5 cents), natural onset scoop/glide, breath-end
        pitch relaxation, and organic throat amplitude shimmer.
      - Series nasal-hum vocal tract: warm low chest/nasal murmur formant (FN1 ~265-305 Hz)
        paired with a deep closed-mouth oral-cavity ANTI-FORMANT NOTCH (~880-1040 Hz,
        -13 dB) that removes open-vowel ('ooh'/'ah') colour and yields a genuine human
        closed-lips hum ('mm' / 'hm').
      - Subtle unvoiced breath-before-tone onset and continuous nasal exhale air that
        gets slightly thinner and airier as the 5-pulse breath empties.
    """
    if rng is None:
        rng = K.RNG

    tail = 0.28
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.025, 0.08) * SR)

    # Role-specific physical tract (Sunniva: 51, deeper/huskier; Berit: 44, hair clearer)
    if role == "berit":
        fn1, notch_f, fn2, fn3 = 278.0, 940.0, 1420.0, 2380.0
        shimmer_amt = 0.038
        air_amt = 0.032
    else:
        fn1, notch_f, fn2, fn3 = 248.0, 835.0, 1300.0, 2220.0
        shimmer_amt = 0.054
        air_amt = 0.040

    if low_held:
        fn1 -= 16.0
        notch_f -= 45.0
        air_amt *= 1.28

    # 1. Organic pitch contour: natural human glide from previous pitch or gentle upward settle,
    #    slow breath-steadiness wander (0.4-1.2 Hz), vocal-fold micro-jitter, and slight
    #    air-pressure sag near the end of a long exhale. ZERO periodic showy vibrato.
    f_curve = np.full(n, freq, dtype=np.float64)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        glide_n = min(int(0.088 * SR), gate_n // 2)
        if glide_n > 8:
            r = np.linspace(0.0, 1.0, glide_n)
            f_curve[:glide_n] = prev_freq + (freq - prev_freq) * (0.5 - 0.5 * np.cos(np.pi * r))
    else:
        scoop_n = min(int(0.115 * SR), gate_n // 2)
        if scoop_n > 8:
            r = np.linspace(0.0, 1.0, scoop_n)
            f0 = freq * (2.0 ** (-22.0 / 1200.0))
            f_curve[:scoop_n] = f0 + (freq - f0) * (0.5 - 0.5 * np.cos(np.pi * r))

    # Slow human intonation wander (non-periodic)
    wander = K.butter_lowpass(rng.standard_normal(n), 1.15, order=2)
    wander = 4.8 * wander / (np.std(wander) + 1e-9)
    # Fine glottal-fold cycle micro-jitter
    jitter = K.butter_bandpass(rng.standard_normal(n), 12.0, 55.0, order=2)
    jitter = 2.6 * jitter / (np.std(jitter) + 1e-9)
    # Gentle lung-pressure relaxation near the end of a 5-pulse exhale
    pos = np.clip(t / max(dur, 0.2), 0.0, 1.0)
    droop = -7.5 * np.clip((pos - 0.62) / 0.38, 0.0, 1.0) ** 1.45 if dur >= 1.1 else 0.0

    f_inst = f_curve * (2.0 ** ((wander + jitter + droop) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    # 2. Breath-exhale envelope: starts softly right on the pulse, settles warmly,
    #    and eases off naturally as lungs empty over 3-5 pulses.
    att_sec = 0.078 if prev_freq is None else 0.036
    rel_sec = 0.22 if dur >= 0.9 else 0.14
    env = np.ones(n, dtype=np.float64)
    att = min(int(att_sec * SR), gate_n // 2)
    rel = min(n - gate_n, int(rel_sec * SR))
    if att > 0:
        env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / att))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    if dur >= 1.1:
        exhale = (0.86 + 0.20 * np.sin(np.pi * np.minimum(pos / 0.52, 1.0))) * (1.0 - 0.42 * (pos ** 1.25))
    else:
        exhale = 0.94 - 0.16 * pos

    # Organic glottal shimmer (human throat texture)
    shimmer = K.butter_bandpass(rng.standard_normal(n), 7.0, 26.0, order=2)
    shimmer = shimmer_amt * shimmer / (np.std(shimmer) + 1e-9)
    p_voice = np.clip(env * exhale * (1.0 + shimmer), 0.0, 1.25)

    # 3. Soft female glottal-pulse harmonic source (warm open quotient, upper harmonics thin as exhale fades)
    b_l, a_l = signal.butter(1, 10.0 / (0.5 * SR), btype="low")
    p_hi = np.clip(signal.lfilter(b_l, a_l, p_voice), 0.0, 1.25)

    glottal = np.zeros(n, dtype=np.float64)
    max_h = min(16, int(2400.0 / max(freq, 80.0)))
    for h in range(1, max_h + 1):
        oq_dip = 0.78 + 0.22 * abs(np.cos(np.pi * h * 0.31))
        w = (1.0 / (h ** 1.56)) * oq_dip
        if h == 1:
            h_env = p_voice ** 0.95
        elif h <= 2:
            h_env = (p_voice ** 0.74) * (p_hi ** 0.34)
        else:
            thin = 1.0 - 0.48 * (pos ** 1.05) if dur >= 1.1 else (1.0 - 0.18 * pos)
            h_env = (p_hi ** (1.12 + 0.09 * min(h - 2, 8))) * thin
        glottal += w * h_env * np.sin(h * phase - 0.22 * (h - 1))

    # 4. Glottal-modulated nasal aspiration + soft nose-air onset ('h-m')
    asp_raw = K.butter_bandpass(rng.standard_normal(n), 340.0, 1650.0, order=2)
    asp_mod = 0.58 + 0.42 * np.clip(np.sin(phase), 0.0, 1.0)
    asp_thin_boost = 1.0 + 0.55 * (pos ** 1.25) if dur >= 1.1 else 1.0
    aspiration = air_amt * asp_raw * asp_mod * env * (0.62 + 0.38 * exhale) * asp_thin_boost

    onset_air = np.zeros(n, dtype=np.float64)
    if prev_freq is None:
        on_n = min(n, int(0.068 * SR))
        tt = np.arange(on_n) / SR
        on_noise = K.butter_bandpass(rng.standard_normal(on_n), 280.0, 1180.0, order=2)
        on_env = np.minimum(1.0, tt / 0.012) * np.exp(-tt / 0.024)
        onset_air[:on_n] = 0.055 * on_noise * on_env

    y = glottal + aspiration + onset_air

    # 5. SERIES CLOSED-MOUTH NASAL HUM TRACT FILTER:
    #    Deep oral side-branch anti-formant notch (~835-940 Hz, -17.5 dB) eliminates open vowel ('ooh')
    #    and softens nasal brightness gently on higher pitches (D4-E4) so they stay closed-lipped.
    fn2_gain = float(np.clip(1.6 - 0.016 * max(0.0, freq - 235.0), -1.4, 1.6))
    y = K.butter_highpass(y, 100.0, order=2)
    y = K.peaking_filter(y, fn1, 1.9, 6.8)           # warm chest/nasal murmur FN1
    y = notch_filter(y, notch_f, 1.35, -17.5)        # deep closed-lips oral anti-formant notch
    y = K.peaking_filter(y, fn2, 2.5, fn2_gain)      # soft closed nasal sinus resonance
    y = K.peaking_filter(y, fn3, 3.0, -4.5)          # damped head cavity (no bright sheen)
    y = K.butter_lowpass(y, 1980.0, order=3)         # closed lips absorb >2 kHz naturally

    # Subtle dynamic darkening across a 5-pulse exhale as lung pressure drops and lips relax
    if dur >= 1.1:
        y_dark = K.butter_lowpass(y, 920.0, order=2)
        dark_mix = 0.42 * (pos ** 1.35)
        y = (1.0 - dark_mix) * y + dark_mix * y_dark

    if low_held:
        y = K.peaking_filter(y, 195.0, 1.7, 2.8)
        y = K.butter_lowpass(y, 1650.0, order=2)

    reg_comp = np.clip((230.0 / max(freq, 130.0)) ** 0.24, 0.80, 1.26)
    return 0.46 * vel * reg_comp * y


def synth_harp_note(freq, dur, vel=1.0, damped=False, rng=None):
    """
    Acoustic pit lever harp (C3-G5):
    Warm flesh-of-finger plucked gut/nylon harp string: blends a softly damped
    fractional-delay waveguide with a luminous wooden soundboard modal bloom
    (1st-4th harmonics with soft 9 ms finger-pad bloom and subtle pluck pitch
    relaxation). Zero pick click or metallic twang.
    """
    if rng is None:
        rng = K.RNG

    tail = 0.42 if damped else 2.25
    render_dur = max(dur + tail, 1.55)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    tau_ring = np.clip(2.55 * (330.0 / max(freq, 120.0)) ** 0.45, 1.05, 3.20)
    lp_a = float(np.clip(0.45 + 0.14 * (freq / 520.0), 0.44, 0.62))

    def run_str(f_s, p_pos):
        exact_d = SR / f_s - lp_a
        M = int(np.floor(exact_d))
        frac = exact_d - M
        if frac < 0.08:
            M -= 1
            frac += 1.0
        ap_c = (1.0 - frac) / (1.0 + frac)
        g_loop = float(np.exp(-1.0 / (f_s * tau_ring)))

        ex_len = M + 4
        noise = rng.standard_normal(ex_len)
        cut_ex = np.clip(540.0 + 1.15 * f_s, 620.0, 1550.0)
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
        zi = np.zeros(max(len(a_ap), len(b_tot)) - 1, dtype=np.float64)

        cur_blk = ex_comb[:M].copy()
        y_s[:min(M, n)] = cur_blk[:min(M, n)]
        pos_i = M
        while pos_i < n:
            nxt, zi = signal.lfilter(b_tot, a_ap, cur_blk, zi=zi)
            take = min(M, n - pos_i)
            y_s[pos_i:pos_i + take] = nxt[:take]
            cur_blk = nxt
            pos_i += M
        return y_s

    p_pos = 0.30 + rng.uniform(-0.015, 0.015)
    s1 = run_str(freq, p_pos)
    s2 = run_str(freq * (2.0 ** (0.30 / 1200.0)), p_pos * 1.10)
    wg = 0.70 * s1 + 0.30 * s2

    # Warm wooden harp soundboard bloom (gives unmistakable round wooden harp ring, never guitar twang)
    f_jit = freq * (2.0 ** (rng.uniform(-1.0, 1.0) / 1200.0))
    f_inst = f_jit * (2.0 ** ((6.5 * np.exp(-t / 0.032)) / 1200.0))
    ph = 2.0 * np.pi * np.cumsum(f_inst) / SR
    att_bloom = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / 0.011)))
    body = np.zeros(n, dtype=np.float64)
    for h, w, decay_k in [(1, 1.00, 1.0), (2, 0.42, 1.65), (3, 0.14, 2.7), (4, 0.045, 4.2)]:
        if h * f_jit < 2400.0:
            body += w * np.sin(h * ph + 0.12 * h) * np.exp(-t / (tau_ring / decay_k))
    body *= att_bloom

    # Normalize waveguide to body energy before blending
    wg_rms = np.sqrt(np.mean(wg[:min(n, int(0.6 * SR))] ** 2)) + 1e-9
    bd_rms = np.sqrt(np.mean(body[:min(n, int(0.6 * SR))] ** 2)) + 1e-9
    y = 0.56 * (wg / wg_rms) * bd_rms + 0.54 * body

    # Soft flesh-of-finger cushion (zero click)
    th_n = min(n, int(0.022 * SR))
    th = K.butter_bandpass(rng.standard_normal(th_n), 110.0, 380.0, order=2)
    y[:th_n] += 0.10 * th * np.minimum(1.0, np.arange(th_n) / (0.004 * SR)) * np.exp(-np.arange(th_n) / (0.0065 * SR))

    y = K.butter_highpass(y, 90.0, order=2)
    y = K.peaking_filter(y, 155.0, 2.0, 2.6)
    y = K.peaking_filter(y, 295.0, 1.9, 3.0)
    y = K.peaking_filter(y, 540.0, 1.7, 1.5)
    y = K.peaking_filter(y, 1850.0, 1.3, -4.2)
    y = K.butter_lowpass(y, 2450.0, order=2)

    att_n = min(n, int(0.0085 * SR))
    y[:att_n] *= 0.5 * (1.0 - np.cos(np.pi * np.arange(att_n) / max(att_n, 1)))

    if damped:
        # Harp notes ring softly across pulses even in steady patterns (let ring gently, never choppy)
        gate_n = int(min(dur + 0.14, render_dur - 0.14) * SR)
        damp_n = min(n - gate_n, int(0.24 * SR))
        if gate_n < n and damp_n > 0:
            y[gate_n:gate_n + damp_n] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(damp_n) / damp_n))
            y[gate_n + damp_n:] = 0.0
    else:
        fo = min(n, int(0.24 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((330.0 / max(freq, 120.0)) ** 0.18, 0.84, 1.18)
    return 0.44 * vel * reg_comp * y


def synth_alto_flute_note(freq, dur, vel=1.0, prev_freq=None, rng=None):
    """
    Wooden / low pit alto flute (G3-G5):
    Hollow, breathy low-register flute doubled by the pit reed player.
    Warm fundamental-dominant cylinder, genuine air-jet chiff onset, continuous
    soft breath halo riding with the column, organic micro-pitch drift (no showy
    vibrato), crisp 45 ms articulation so it breathes smoothly inward on pulses 6-9.
    """
    if rng is None:
        rng = K.RNG

    tail = 0.24
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.025, 0.08) * SR)

    f_curve = np.full(n, freq, dtype=np.float64)
    if prev_freq is not None and abs(prev_freq - freq) > 1.0:
        sn = min(int(0.032 * SR), gate_n // 3)
        r = np.linspace(0.0, 1.0, sn)
        s_dir = 1.0 if prev_freq > freq else -1.0
        f0 = freq * (2.0 ** (s_dir * 7.0 / 1200.0))
        f_curve[:sn] = f0 + (freq - f0) * (0.5 - 0.5 * np.cos(np.pi * r))
    else:
        sn = min(int(0.038 * SR), gate_n // 3)
        r = np.linspace(0.0, 1.0, sn)
        f0 = freq * (2.0 ** (-10.0 / 1200.0))
        f_curve[:sn] = f0 + (freq - f0) * (0.5 - 0.5 * np.cos(np.pi * r))

    drift = K.butter_lowpass(rng.standard_normal(n), 2.2, order=2)
    drift = 3.0 * drift / (np.std(drift) + 1e-9)
    f_inst = f_curve * (2.0 ** (drift / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    att_sec = 0.044 if dur <= 0.55 else 0.068
    rel_sec = 0.14
    env = np.ones(n, dtype=np.float64)
    att = min(int(att_sec * SR), gate_n // 2)
    rel = min(n - gate_n, int(rel_sec * SR))
    if att > 0:
        env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / att))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.15), 0.0, 1.0)
    breath_shape = 0.80 + 0.25 * np.sin(np.pi * (pos ** 0.78))
    p_air = np.clip(env * breath_shape, 0.0, 1.15)

    # Low alto flute hollow harmonic series (warm f0, soft 2nd, delicate 3rd/4th)
    b_l, a_l = signal.butter(1, 14.0 / (0.5 * SR), btype="low")
    p_hi = np.clip(signal.lfilter(b_l, a_l, p_air), 0.0, 1.15)
    weights = [(1, 1.00), (2, 0.36), (3, 0.14), (4, 0.045), (5, 0.018)]
    y = np.zeros(n, dtype=np.float64)
    for h, w in weights:
        if h * freq >= 0.42 * SR:
            continue
        h_env = p_air if h == 1 else (p_hi ** (0.95 + 0.22 * (h - 1)))
        y += w * h_env * np.sin(h * phase + 0.15 * h)

    # Authentic wooden flute air-jet chiff at onset + gentle continuous embouchure breath halo
    ch_n = min(n, int(0.052 * SR))
    tt = np.arange(ch_n) / SR
    chiff = K.butter_bandpass(rng.standard_normal(ch_n), 850.0, 3100.0, order=2)
    ch_env = np.minimum(1.0, tt / 0.005) * np.exp(-tt / 0.016)
    y[:ch_n] += 0.11 * chiff * ch_env

    air_lo = K.butter_bandpass(rng.standard_normal(n), max(220.0, freq * 0.8), min(2800.0, freq * 3.8), order=2)
    air_hi = K.butter_bandpass(rng.standard_normal(n), 1500.0, 3800.0, order=2)
    y += (0.042 * air_lo + 0.018 * air_hi) * (p_air ** 1.05)

    y = K.butter_highpass(y, 160.0, order=2)
    y = K.peaking_filter(y, 380.0, 1.4, 2.4)
    y = K.peaking_filter(y, 1250.0, 1.5, -1.8)
    y = K.butter_lowpass(y, 3600.0, order=2)

    reg_comp = np.clip((360.0 / max(freq, 180.0)) ** 0.18, 0.82, 1.18)
    return 0.36 * vel * reg_comp * y


def synth_bowed_cello_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False, rng=None):
    """
    Single bowed acoustic pit cello (C2-A3):
    Single stick-slip bowed string (zero section chorus), responsive bow articulation
    for steady 1-pulse walking patterns as well as deep sustained 5-pulse holds,
    subtle bow-hair rosin bite, authentic cello body cavity modes (A0 ~66 Hz,
    B1- ~128 Hz, B1+ ~182 Hz, warm hollow dip ~390 Hz, bridge hill ~1150 Hz).
    """
    if rng is None:
        rng = K.RNG

    tail = 0.30 if not fade_out else 0.46
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - 0.014, 0.08) * SR)

    f_curve = np.full(n, freq, dtype=np.float64)
    pull_n = min(int(0.030 * SR), gate_n // 3)
    if pull_n > 4:
        r = np.linspace(0.0, 1.0, pull_n)
        if prev_freq is not None and abs(prev_freq - freq) > 1.0:
            s_dir = 1.0 if prev_freq > freq else -1.0
            f0 = freq * (2.0 ** (s_dir * 8.0 / 1200.0))
        else:
            f0 = freq * (2.0 ** (-7.5 / 1200.0))
        f_curve[:pull_n] = f0 + (freq - f0) * (0.5 - 0.5 * np.cos(np.pi * r))

    # Very gentle delayed finger warmth only on held notes (>= 0.8 s), never showy
    if dur >= 0.85:
        vib_on = np.clip((t - 0.35) / 0.45, 0.0, 1.0)
        vib = 7.5 * vib_on * np.sin(2.0 * np.pi * (4.6 + rng.uniform(-0.2, 0.2)) * t + rng.uniform(0, 6.28))
    else:
        vib = np.zeros(n)

    slow_drift = K.butter_lowpass(rng.standard_normal(n), 2.2, order=2)
    slow_drift = 2.0 * slow_drift / (np.std(slow_drift) + 1e-9)
    f_inst = f_curve * (2.0 ** ((vib + slow_drift) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    att_sec = 0.044 if dur <= 0.48 else (0.068 if dur <= 0.90 else 0.110)
    rel_sec = 0.19 if not fade_out else 0.38
    env = np.ones(n, dtype=np.float64)
    att = min(int(att_sec * SR), gate_n // 2)
    rel = min(n - gate_n, int(rel_sec * SR))
    if att > 0:
        env[:att] = 0.5 * (1.0 - np.cos(np.pi * np.arange(att) / att))
    if gate_n < n:
        env[gate_n:gate_n + rel] = 0.5 * (1.0 + np.cos(np.pi * np.arange(rel) / max(rel, 1)))
        env[gate_n + rel:] = 0.0

    pos = np.clip(t / max(dur, 0.15), 0.0, 1.0)
    if fade_out:
        bow_curve = 0.96 * (1.0 - 0.78 * (pos ** 1.15))
    elif dur >= 0.9:
        bow_curve = 0.80 + 0.22 * np.sin(np.pi * (pos ** 0.72))
    else:
        bow_curve = 0.92 + 0.10 * np.exp(-t / 0.18)

    bow_tex = K.butter_bandpass(rng.standard_normal(n), 8.0, 24.0, order=2)
    bow_tex = 0.036 * bow_tex / (np.std(bow_tex) + 1e-9)
    p_bow = np.clip(env * bow_curve * (1.0 + bow_tex), 0.0, 1.2)

    beta = 0.11 + rng.uniform(-0.008, 0.008)
    y = np.zeros(n, dtype=np.float64)
    max_h = min(22, int(2800.0 / max(freq, 55.0)))
    b_l, a_l = signal.butter(1, 16.0 / (0.5 * SR), btype="low")
    p_hi = np.clip(signal.lfilter(b_l, a_l, p_bow), 0.0, 1.2)

    for h in range(1, max_h + 1):
        hf = h * freq
        comb = abs(np.sinc(h * beta))
        base_w = (1.0 / (h ** 1.16)) * (0.30 + 0.70 * comb)
        warm_roll = 1.0 / (1.0 + (hf / 1320.0) ** 2.4)
        if h <= 2:
            h_env = p_bow ** 0.92
        elif h <= 6:
            h_env = (p_bow ** 0.66) * (p_hi ** 0.42)
        else:
            h_env = (p_hi ** (0.98 + 0.08 * min(h - 6, 8))) * (env ** 0.50)
        ph_off = rng.uniform(0.0, 0.35) if h > 1 else 0.0
        y += base_w * warm_roll * h_env * np.sin(h * phase + ph_off)

    # Low rosin bow-hair bite and warm horsehair breath
    bite_n = min(n, int(0.056 * SR))
    bite = K.butter_bandpass(rng.standard_normal(bite_n), 380.0, 1650.0, order=2)
    bite_env = np.exp(-np.arange(bite_n) / (0.017 * SR)) * np.minimum(1.0, np.arange(bite_n) / (0.006 * SR))
    y[:bite_n] += 0.045 * bite * bite_env

    rosin = K.butter_bandpass(rng.standard_normal(n), 580.0, 2100.0, order=2)
    y += 0.013 * rosin * (p_bow ** 1.1)

    # Authentic cello wood-body modes (rich warm mahogany, no buzz on D2/F2)
    y = K.butter_highpass(y, 55.0, order=2)
    y = K.peaking_filter(y, 66.0, 2.6, 4.2)     # A0 f-hole air cavity
    y = K.peaking_filter(y, 126.0, 2.6, 4.6)    # B1- lower wood mode
    y = K.peaking_filter(y, 188.0, 2.4, 3.8)    # B1+ upper wood mode
    y = K.peaking_filter(y, 390.0, 1.8, -2.8)   # hollow cello wood dip
    y = K.peaking_filter(y, 680.0, 1.6, 1.4)    # warm chest presence
    y = K.peaking_filter(y, 1120.0, 1.6, 1.8)   # cello bridge hill
    y = K.butter_lowpass(y, 2320.0, order=2)

    reg_comp = np.clip((125.0 / max(freq, 62.0)) ** 0.16, 0.84, 1.20)
    return 0.42 * vel * reg_comp * y


def synth_pizz_cello_note(freq, dur, vel=1.0, damped=False, rng=None):
    """Thumb-plucked acoustic pit cello (C2-A3), matching Chapter 4 Version T."""
    if rng is None:
        rng = K.RNG

    tau1 = np.clip(1.05 * (110.0 / max(freq, 62.0)) ** 0.42, 0.52, 1.38)
    render_dur = max(dur + 0.55, tau1 * 2.8, 1.35)
    n = int(render_dur * SR)
    t = np.arange(n) / SR

    f_jit = freq * (2.0 ** (rng.uniform(-1.5, 1.5) / 1200.0))
    stretch_cents = 9.5 * np.exp(-t / 0.042)
    f_inst = f_jit * (2.0 ** (stretch_cents / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

    att = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / 0.0075)))
    p_pos = 0.24 + rng.uniform(-0.02, 0.02)
    y = np.zeros(n, dtype=np.float64)
    for h in range(1, 10):
        hf = h * f_jit
        if hf > 2200.0:
            continue
        comb = abs(np.sin(np.pi * h * p_pos))
        w = (1.0 / (h ** 1.65)) * (0.35 + 0.65 * comb)
        if h == 1:
            w = 1.05
        elif h == 2:
            w *= 1.15
        tau_h = tau1 / (1.0 + 0.72 * ((h - 1) ** 1.65))
        ph_h = rng.uniform(0.0, 0.5) if h > 1 else 0.0
        y += w * np.sin(h * phase + ph_h) * np.exp(-t / tau_h)
    y *= att

    thud_n = min(n, int(0.045 * SR))
    tt = np.arange(thud_n) / SR
    flesh = K.butter_bandpass(rng.standard_normal(thud_n), 75.0, 290.0, order=2)
    flesh_env = np.exp(-tt / 0.011) * np.minimum(1.0, tt / 0.0025)
    ebony = K.butter_bandpass(rng.standard_normal(thud_n), 320.0, 980.0, order=2)
    ebony_env = np.exp(-tt / 0.0055) * np.minimum(1.0, tt / 0.0018)
    y[:thud_n] += 0.28 * flesh * flesh_env + 0.075 * ebony * ebony_env

    y = K.butter_highpass(y, 52.0, order=2)
    y = K.peaking_filter(y, 66.0, 2.4, 3.8)
    y = K.peaking_filter(y, 128.0, 2.4, 4.6)
    y = K.peaking_filter(y, 182.0, 2.2, 3.6)
    y = K.peaking_filter(y, 310.0, 1.8, 1.8)
    y = K.peaking_filter(y, 620.0, 1.4, -3.2)
    y = K.butter_lowpass(y, 1650.0, order=2)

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


def synth_human_breath(way, dur, who="berit", level=1.0, rng=None):
    """
    Quiet, physical, non-acted human breath with ZERO voice and ZERO surf-like white hiss:
      - Narrow pharyngeal and soft-palate resonant air bands shaped by real vocal-tract
        cavities (steeply rolled off above 1.8-2.3 kHz so it reads as close throat/nose air,
        not ocean waves or radio static).
      - 'out' (5 pulses): begins promptly with soft lip-parting warmth, thins and narrows
        as lungs empty across the five pulses.
      - 'in'  (4 pulses): natural ~85 ms turn-around hush at start, then draws cooler hollow
        back-of-palate air upward across the four pulses, settling softly at the top.
    """
    if rng is None:
        rng = K.RNG

    n = int(np.ceil(dur * SR))
    t = np.arange(n) / SR
    u = np.clip(t / max(dur, 0.05), 0.0, 1.0)

    if who == "sunniva":
        f_th = 290.0
        f_mid = 680.0
        f_pal = 1280.0
        lp_cut = 1650.0 if way == "out" else 1980.0
        base_gain = 0.145
    else:  # berit (44, near, clear)
        f_th = 385.0
        f_mid = 880.0
        f_pal = 1620.0
        lp_cut = 1850.0 if way == "out" else 2280.0
        base_gain = 0.165

    # Organic slow air-eddy modulation (2-7 Hz) so airflow breathes rather than hissing flatly
    eddy = K.butter_bandpass(rng.standard_normal(n), 1.8, 7.2, order=2)
    eddy = 1.0 + 0.16 * eddy / (np.std(eddy) + 1e-9)

    # Three narrow physical cavity bands (pharynx, oral-velar constriction, cool palate edge)
    th_band = K.butter_bandpass(rng.standard_normal(n), f_th * 0.72, f_th * 1.38, order=3)
    mid_band = K.butter_bandpass(rng.standard_normal(n), f_mid * 0.72, f_mid * 1.35, order=3)
    pal_band = K.butter_bandpass(rng.standard_normal(n), f_pal * 0.78, f_pal * 1.28, order=3)

    if way == "out":
        # Starts promptly on soft parted lips, warm chest air early, thins smoothly to near-nothing
        att = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / (0.085 if who == "sunniva" else 0.062))))
        tail_fade = 0.5 * (1.0 + np.cos(np.pi * np.clip((u - 0.88) / 0.12, 0.0, 1.0)))
        env = att * ((1.0 - u) ** 1.28 + 0.03 * (1.0 - u)) * tail_fade
        w_th = 0.85 * ((1.0 - u) ** 0.55)
        w_mid = 0.78 * ((1.0 - u) ** 0.75)
        w_pal = 0.18 * ((1.0 - u) ** 1.80)
        y = (w_th * th_band + w_mid * mid_band + w_pal * pal_band) * env * eddy
    else:
        # Natural 85 ms lung-reversal hush at start, then cool hollow palate inhale expanding upward
        delay_sec = 0.105 if who == "sunniva" else 0.082
        u_in = np.clip((t - delay_sec) / max(dur - delay_sec, 0.05), 0.0, 1.0)
        att0 = 0.5 * (1.0 - np.cos(np.pi * np.clip((t - delay_sec) / 0.11, 0.0, 1.0)))
        open_p = 1.05 if who == "sunniva" else 0.82
        rise = 0.06 + 0.94 * (u_in ** open_p)
        top_close = 0.5 * (1.0 + np.cos(np.pi * np.clip((u_in - 0.82) / 0.18, 0.0, 1.0)))
        env = att0 * rise * top_close
        # Cooler hollow palate suction distinguishes IN unmistakably from warm OUT
        w_th = 0.42 * (0.45 + 0.55 * (1.0 - u_in))
        w_mid = 0.72 * (0.35 + 0.65 * u_in)
        w_pal = 0.44 * (0.20 + 0.80 * (u_in ** 1.1))
        y = (w_th * th_band + w_mid * mid_band + w_pal * pal_band) * env * eddy

    y = K.butter_highpass(y, 165.0, order=2)
    y = K.butter_lowpass(y, lp_cut, order=3)
    rms = np.sqrt(np.mean(y ** 2)) + 1e-9
    return (base_gain * level / max(rms, 0.04)) * y * 0.11


def synth_six_breaths_cycle(out_dur, in_dur, level=1.0, rng=None):
    """
    Six porters breathing softly together (stereo): six independent warm chest breathers
    staggered naturally (+0 to +165 ms), softly pan-spread across the hall with zero harsh hiss.
    """
    if rng is None:
        rng = K.RNG
    total_dur = out_dur + in_dur + 0.28
    n = int(np.ceil(total_dur * SR))
    st = np.zeros((n, 2), dtype=np.float64)
    specs = [
        (-0.58, 0.000, 240.0, 0.88),
        (-0.34, 0.055, 275.0, 0.96),
        (-0.10, 0.105, 330.0, 0.84),
        (+0.14, 0.030, 255.0, 0.92),
        (+0.38, 0.145, 360.0, 0.82),
        (+0.60, 0.080, 300.0, 0.90),
    ]
    for pan, dt, f_th, w in specs:
        for way, d_seg, t_off in [("out", out_dur, dt), ("in", in_dur, dt + out_dur)]:
            b = synth_human_breath(way, d_seg, who=("sunniva" if f_th < 305 else "berit"), level=w * 0.54 * level, rng=rng)
            b = K.peaking_filter(b, f_th, 1.8, 2.5)
            b = K.butter_lowpass(b, 1550.0, order=3)
            K.add_mono_to_stereo(st, b, t_off, pan=pan, gain=1.0)
    return st


def synth_first_breath_cry(rng=None):
    """
    A newborn's first breath (ragged wet inward gasp) and raw first cry behind a closed
    wooden hospital door — ONCE, no sweetness, no musical pitch swoop. Heavily muffled
    through thick door wood (<780 Hz main transmission + faint edge leak).
    """
    if rng is None:
        rng = K.RNG

    dur = 3.80
    n = int(dur * SR)
    y = np.zeros(n, dtype=np.float64)

    # Subtle quiet corridor air bed
    corridor = K.butter_bandpass(rng.standard_normal(n), 180.0, 620.0, order=2)
    y += 0.004 * corridor

    def add_wet_gasp(t0, g_dur, amp=1.0):
        m = int(g_dur * SR)
        tt = np.arange(m) / SR
        u = tt / max(g_dur, 0.05)
        # Sharp ragged wet newborn inhale: starts abrupt, rises with wet airway sputter, catches hard
        g_env = np.minimum(1.0, tt / 0.032) * (0.35 + 0.65 * (u ** 0.7)) * (1.0 - np.clip((u - 0.86) / 0.14, 0.0, 1.0)) ** 1.6
        n_trach = K.butter_bandpass(rng.standard_normal(m), 380.0, 920.0, order=3)
        n_wet = K.butter_bandpass(rng.standard_normal(m), 880.0, 1950.0, order=3)
        # Irregular wet mucosal flutter (not clean sine!)
        flut_n = K.butter_bandpass(rng.standard_normal(m), 24.0, 58.0, order=2)
        flut = 1.0 + 0.42 * flut_n / (np.std(flut_n) + 1e-9)
        sig = amp * (0.80 * n_trach + 0.55 * n_wet) * g_env * np.clip(flut, 0.2, 1.8)
        i0 = int(t0 * SR)
        e0 = min(n, i0 + m)
        y[i0:e0] += sig[:e0 - i0]

    def add_raw_first_cry(t0, c_dur, f_base, amp=1.0):
        m = int(c_dur * SR)
        tt = np.arange(m) / SR
        u = tt / max(c_dur, 0.05)
        # FLAT, tight, strained newborn cry — NO smooth bouncing arch!
        # Starts with sudden flat tense squeeze, holds raggedly flat, then collapses as air runs out
        flat_contour = f_base * (1.0 + 0.035 * np.exp(-tt / 0.08) - 0.11 * np.clip((u - 0.74) / 0.26, 0.0, 1.0) ** 1.3)
        # Coarse irregular laryngeal roughness (chaotic infant vocal-fold jitter)
        rough_lo = K.butter_bandpass(rng.standard_normal(m), 9.0, 32.0, order=2)
        rough_lo = 0.042 * rough_lo / (np.std(rough_lo) + 1e-9)
        rough_hi = K.butter_bandpass(rng.standard_normal(m), 35.0, 95.0, order=2)
        rough_hi = 0.022 * rough_hi / (np.std(rough_hi) + 1e-9)
        f_inst = flat_contour * (1.0 + rough_lo + rough_hi)
        ph = 2.0 * np.pi * np.cumsum(f_inst) / SR

        # Strained harsh laryngeal source + chaotic subharmonic period-doubling breaks (dysphonation)
        raw_c = np.zeros(m, dtype=np.float64)
        for h in range(1, 9):
            raw_c += (1.0 / (h ** 0.78)) * np.sin(h * ph + 0.45 * h)
        # Aperiodic voice-break envelope (subtle raw vocal-cord crack, never buzzy synth)
        brk_mod = np.clip(K.butter_lowpass(rng.standard_normal(m), 5.5, order=2), 0.0, 2.0)
        brk_mod /= (np.max(brk_mod) + 1e-9)
        sub_grit = (0.20 * brk_mod + 0.06) * np.sin(0.5 * ph + 0.3)
        # Choked breathy ignition burst at the very beginning + harsh air turbulence throughout
        ign = np.exp(-tt / 0.095)
        turbulence = (0.34 + 0.65 * ign) * K.butter_bandpass(rng.standard_normal(m), 380.0, 1650.0, order=2)
        src = raw_c + sub_grit + turbulence

        # Pinched newborn pharyngeal formants (tight nasal-throat constriction)
        c1 = K.peaking_filter(src, 940.0, 2.3, 6.5)
        c1 = K.peaking_filter(c1, 2050.0, 2.5, 4.0)

        # Abrupt ragged onset, tense flat body with amplitude stutter, sudden drop on air-out
        stut = 1.0 + 0.16 * K.butter_bandpass(rng.standard_normal(m), 6.0, 20.0, order=2)
        att = np.minimum(1.0, tt / 0.036)
        rel = 0.5 * (1.0 + np.cos(np.pi * np.clip((u - 0.80) / 0.20, 0.0, 1.0)))
        env = att * rel * np.clip(stut, 0.70, 1.30) * (1.0 - 0.36 * (u ** 1.6))
        sig = amp * 0.24 * c1 * env
        i0 = int(t0 * SR)
        e0 = min(n, i0 + m)
        y[i0:e0] += sig[:e0 - i0]

    # 1. THE FIRST BREATH (0.28 to 0.82 s): clearly audible ragged wet inward gasp
    add_wet_gasp(0.28, 0.54, amp=0.95)
    # 2. Tense 220 ms catch at full lungs, then ONE raw flat strained first cry (1.04 to 2.28 s) — ONCE
    add_raw_first_cry(1.04, 1.24, 448.0, amp=1.00)
    # 3. Tiny quiet trailing intake catch (2.42 to 2.66 s) — then closed-door silence
    add_wet_gasp(2.42, 0.24, amp=0.26)

    # 4. Thick closed wooden door acoustic muffling:
    #    Main transmission steeply cut above 650 Hz + wood panel body (250 Hz) + faint door-frame leak
    y = K.butter_highpass(y, 130.0, order=2)
    y_wood = K.butter_lowpass(y, 650.0, order=4)
    y_leak = K.butter_bandpass(y, 650.0, 1280.0, order=2)
    y = y_wood + 0.12 * y_leak
    y = K.peaking_filter(y, 255.0, 1.4, 2.8)
    y /= (np.max(np.abs(y)) + 1e-9)
    return 0.28 * y
