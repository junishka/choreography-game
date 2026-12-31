#!/usr/bin/env python3
"""
Renders all nine Chapter 5 (Ebb) audio sketches into out5/, reading every note,
breath timing, and tempo map strictly from ./versions5.json:
  - ebb-U.mp3, ebb-V.mp3, ebb-W.mp3:
      0:00  all 45 pulses once on stage (certain), with breath and open ending
      0:26  twice round without a break (loop x 2 = 90 pulses, 45->1 join at 0:44)
      1:06  first nine alone, three times round, at 3/4 learning speed (14.4 s)
      1:24  corridor hum (wrong way round: 4 tone / 5 breath), stopping mid-phrase
  - ebb-remade-U.mp3, ebb-remade-V.mp3, ebb-remade-W.mp3:
      remade stage variation (two voices 1 pulse apart, nines 2 and 5 at 2/3 speed = 21.6 s)
  - piece-so-far-5-U.mp3, piece-so-far-5-V.mp3, piece-so-far-5-W.mp3:
      ../now5/ref-from-the-top-to-the-end-of-his-half.f32 verbatim, then Ebb straight
      on from 81.2956 s without a break in the same room and level.

Run from inside out5/:
    python3 render_ebb5.py                # renders all 9 sketches
    python3 render_ebb5.py U main         # renders ebb-U.mp3 only
    python3 render_ebb5.py U remade       # renders ebb-remade-U.mp3 only
    python3 render_ebb5.py U piece        # renders piece-so-far-5-U.mp3 only
"""

import json
import os
import re
import subprocess
import sys

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
RUN_DIR = os.path.abspath(os.path.join(HERE, ".."))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import instruments5 as I  # noqa: E402

K = I.K
SR = K.SR
PULSE_SEC = 0.4
JOIN_SEC = 81.295604
REF_PIECE_F32 = os.path.join(RUN_DIR, "now5", "ref-from-the-top-to-the-end-of-his-half.f32")
VERSIONS_JSON = os.path.join(HERE, "versions5.json")

# Per-instrument mix gain, stereo position, and room wet send inside the band's room
# Voice leads unmistakably in front; companions weave quietly underneath and on breath-in
INST_MIX = {
    "voice":       {"gain": 1.62, "pan": -0.04, "ws": 0.26},
    "voice1":      {"gain": 1.42, "pan": -0.15, "ws": 0.26},
    "voice2":      {"gain": 1.32, "pan": +0.15, "ws": 0.26},
    "harp":        {"gain": 0.39, "pan": +0.20, "ws": 0.34},
    "pizz_cello":  {"gain": 0.54, "pan": -0.22, "ws": 0.30},
    "marimba":     {"gain": 0.45, "pan": +0.22, "ws": 0.34},
    "alto_flute":  {"gain": 0.56, "pan": -0.20, "ws": 0.38},
    "bowed_cello": {"gain": 0.41, "pan": -0.18, "ws": 0.34},
    "clarinet":    {"gain": 0.52, "pan": +0.22, "ws": 0.38},
}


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


def export_mp3(path, mix):
    peak = float(np.max(np.abs(mix)))
    max_pk = 10.0 ** (-1.2 / 20.0)
    if peak > max_pk:
        mix = mix * (max_pk / peak)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-c:a", "libmp3lame", "-b:a", "192k", path,
        ],
        input=mix.astype("<f4").tobytes(),
        check=True,
    )
    return measure_lufs(mix), float(np.max(np.abs(mix)))


def build_pulse_times(num_pulses, base_rate=1.0, tempo_map=None):
    """
    Returns array t_p of length num_pulses + 1 where t_p[p - 1] is the onset time
    (in seconds) of 1-based pulse p, and t_p[num_pulses] is total duration.
    tempo_map is list of [start_pulse_1based, rate].
    """
    t_p = np.zeros(num_pulses + 1, dtype=np.float64)
    for p in range(1, num_pulses + 1):
        rate = base_rate
        if tempo_map:
            for sp, r in tempo_map:
                if p >= sp:
                    rate = r * base_rate
        t_p[p] = t_p[p - 1] + (PULSE_SEC / rate)
    return t_p


def synth_event(ev, dur_sec, prev_freq, rng, hard_stop=False):
    inst = ev["instrument"]
    freq = K.note_to_freq(ev["note"])
    vel = float(ev.get("loudness", 0.9))

    if inst == "voice":
        sig = I.synth_voice_remade_note(
            freq, dur_sec, vel=vel, prev_freq=prev_freq,
            role="sunniva", low_held=bool(ev.get("low_held", False)), rng=rng,
        )
    elif inst == "voice1":
        sig = I.synth_voice_remade_note(
            freq, dur_sec, vel=vel, prev_freq=prev_freq,
            role="sunniva", low_held=False, rng=rng,
        )
    elif inst == "voice2":
        sig = I.synth_voice_remade_note(
            freq, dur_sec, vel=vel, prev_freq=prev_freq,
            role="berit", low_held=False, rng=rng,
        )
    elif inst == "harp":
        sig = I.synth_harp_note(
            freq, dur_sec, vel=vel, damped=bool(ev.get("damped", True)), rng=rng,
        )
    elif inst == "pizz_cello":
        sig = I.synth_pizz_cello_note(
            freq, dur_sec, vel=vel, damped=bool(ev.get("damped", True)), rng=rng,
        )
    elif inst == "marimba":
        K.RNG = rng
        sig = K.synth_marimba_note(freq, dur_sec, vel=vel)
        # Soft felt-mallet warmth so low rosewood sits gently under the hum
        sig = K.butter_lowpass(sig, 1850.0, order=2)
    elif inst == "alto_flute":
        sig = I.synth_alto_flute_note(freq, dur_sec, vel=vel, prev_freq=prev_freq, rng=rng)
    elif inst == "bowed_cello":
        sig = I.synth_bowed_cello_note(
            freq, dur_sec, vel=vel, prev_freq=prev_freq,
            fade_out=bool(ev.get("fade_out", False)), rng=rng,
        )
    elif inst == "clarinet":
        K.RNG = rng
        sig = K.synth_clarinet_note(freq, dur_sec, vel=vel)
        sig = K.butter_lowpass(sig, 2100.0, order=2)
    else:
        raise ValueError(f"Unknown instrument: {inst}")

    if hard_stop:
        # Clean abrupt stop for corridor hum cutting off mid-phrase
        cut_n = min(len(sig), int(dur_sec * SR))
        fade_n = min(cut_n, int(0.045 * SR))
        sig = sig[:cut_n].copy()
        if fade_n > 0:
            sig[-fade_n:] *= 0.5 * (1.0 + np.cos(np.pi * np.arange(fade_n) / fade_n))
    return sig


def place_form(
    dry, wet, form_data, t_offset,
    base_rate=1.0, max_pulse=None, repeats=1,
    include_breath=True, breath_scale=1.0,
    corridor_mode=False, seed=5000,
):
    rng = np.random.default_rng(seed)
    n_pulses = max_pulse if max_pulse is not None else int(form_data["pulses"])
    tempo_map = form_data.get("tempo_map")
    t_p = build_pulse_times(n_pulses, base_rate=base_rate, tempo_map=tempo_map)
    cycle_dur = float(t_p[n_pulses])
    stop_after = form_data.get("stop_after_pulse")

    notes = [ev for ev in form_data["notes"] if ev["pulse"] <= n_pulses]
    notes_by_inst = {}
    for ev in notes:
        notes_by_inst.setdefault(ev["instrument"], []).append(ev)

    for rep in range(repeats):
        rep_t0 = t_offset + rep * cycle_dur
        for inst, evs in notes_by_inst.items():
            evs_s = sorted(evs, key=lambda x: x["pulse"])
            mix_cfg = INST_MIX[inst]
            prev_f = None
            prev_end_p = None
            for ev in evs_s:
                p0 = int(ev["pulse"])
                lp = int(ev["length"])
                p1 = min(p0 + lp, n_pulses + 1)
                onset = rep_t0 + float(t_p[p0 - 1])
                dur_sec = float(t_p[p1 - 1] - t_p[p0 - 1])
                # Connected legato only when same instrument continues immediately without rest
                pf = prev_f if (prev_end_p == p0) else None
                hard_stop = (stop_after is not None and (p0 + lp - 1) >= stop_after)
                sig = synth_event(ev, dur_sec, pf, rng, hard_stop=hard_stop)

                g = mix_cfg["gain"] * (0.76 if corridor_mode else 1.0)
                pan = mix_cfg["pan"] if not corridor_mode else +0.16
                ws = mix_cfg["ws"] if not corridor_mode else 0.52
                K.add_mono_to_stereo(dry, sig, onset, pan=pan, gain=g)
                K.add_mono_to_stereo(wet, sig, onset, pan=pan, gain=g * ws)

                prev_f = K.note_to_freq(ev["note"])
                prev_end_p = p0 + lp

        if include_breath:
            for bc in form_data.get("breath_cycles", []):
                bp = int(bc["pulse"])
                bl = int(bc["length"])
                if bp > n_pulses:
                    continue
                bp1 = min(bp + bl, n_pulses + 1)
                b_on = rep_t0 + float(t_p[bp - 1])
                b_dur = float(t_p[bp1 - 1] - t_p[bp - 1])
                way = bc["way"]
                who = bc.get("who", "berit")
                # Intimate balance: breath out is subtle beneath hum, clearer in silent fifth nine (37-41),
                # and breath in (6-9, 15-18, ...) is gently present beside the companion instrument.
                if corridor_mode:
                    b_lvl = 0.62 * breath_scale
                elif way == "out":
                    b_lvl = (0.98 if bp >= 37 else 0.42) * breath_scale
                else:
                    b_lvl = 0.95 * breath_scale
                bsig = I.synth_human_breath(way, b_dur, who=who, level=b_lvl, rng=rng)
                b_pan = +0.16 if corridor_mode else 0.0
                b_ws = 0.34 if corridor_mode else 0.14
                K.add_mono_to_stereo(dry, bsig, b_on, pan=b_pan, gain=1.0)
                K.add_mono_to_stereo(wet, bsig, b_on, pan=b_pan, gain=b_ws)

    return repeats * cycle_dur


def finish_room(dry, wet, ir_l, ir_r, rev_gain=0.74):
    n_samp = len(dry)
    rev_l = signal.fftconvolve(wet[:, 0], ir_l, mode="full")[:n_samp]
    rev_r = signal.fftconvolve(wet[:, 1], ir_r, mode="full")[:n_samp]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])
    mix = dry + rev_gain * reverb
    mix[:, 0] = K.butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = K.butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = K.high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = K.high_shelf(mix[:, 1], 1600.0, 0.9)
    fi = int(0.008 * SR)
    fo = int(0.24 * SR)
    if len(mix) > fi:
        mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    if len(mix) > fo:
        mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]
    return mix


def render_main_sketch(vkey, vdata, ir_l, ir_r):
    """
    Layout required by D:
      0:00 ( 0.0s) : all 45 pulses once on stage (certain), with breath and open ending
      0:26 (26.0s) : twice round without a break (loop x 2 = 36.0s, join at 44.0s)
      1:06 (66.0s) : first nine alone, 3x round, at 3/4 learning speed (14.4s)
      1:24 (84.0s) : corridor hum (wrong way round: 4 tone / 5 breath), stops mid-phrase
    """
    total_sec = 92.5
    n_samp = int(np.ceil(total_sec * SR))
    dry = np.zeros((n_samp, 2), dtype=np.float64)
    wet = np.zeros((n_samp, 2), dtype=np.float64)
    seed_base = {"U": 5300, "V": 5400, "W": 5500}[vkey]

    place_form(dry, wet, vdata["forms"]["certain"], 0.0, base_rate=1.0, repeats=1, seed=seed_base + 1)
    place_form(dry, wet, vdata["forms"]["loop"], 26.0, base_rate=1.0, repeats=2, seed=seed_base + 2)
    place_form(dry, wet, vdata["forms"]["loop"], 66.0, base_rate=0.75, max_pulse=9, repeats=3, seed=seed_base + 3)
    place_form(dry, wet, vdata["forms"]["hum"], 84.0, base_rate=1.0, repeats=1, corridor_mode=True, seed=seed_base + 4)

    mix = finish_room(dry, wet, ir_l, ir_r)
    # Calibrate gain on the stage certain section (0.0 to 18.8 s) to -20.50 LUFS
    # so both certain alone (~-20.5 LUFS) and the full file (~-21.1 LUFS) sit right at ref-noor-certain (-21.00 LUFS)
    cert_lufs = measure_lufs(mix[:int(18.8 * SR)])
    gain = 10.0 ** ((-20.50 - cert_lufs) / 20.0)
    mix *= gain

    out_path = os.path.join(HERE, f"ebb-{vkey}.mp3")
    full_lufs, pk = export_mp3(out_path, mix)
    cert_after = measure_lufs(mix[:int(18.8 * SR)])
    print(f"Wrote ebb-{vkey}.mp3           | dur={total_sec:5.1f}s | cert={cert_after:6.2f} | full={full_lufs:6.2f} LUFS | pk={pk:.3f}")


def render_remade_sketch(vkey, vdata, ir_l, ir_r):
    total_sec = 24.8
    n_samp = int(np.ceil(total_sec * SR))
    dry = np.zeros((n_samp, 2), dtype=np.float64)
    wet = np.zeros((n_samp, 2), dtype=np.float64)
    seed_base = {"U": 5350, "V": 5450, "W": 5550}[vkey]

    place_form(dry, wet, vdata["forms"]["remade"], 0.0, base_rate=1.0, repeats=1, seed=seed_base + 1)
    mix = finish_room(dry, wet, ir_l, ir_r)
    cur_lufs = measure_lufs(mix[:int(22.2 * SR)])
    mix *= 10.0 ** ((-20.80 - cur_lufs) / 20.0)

    out_path = os.path.join(HERE, f"ebb-remade-{vkey}.mp3")
    lufs, pk = export_mp3(out_path, mix)
    print(f"Wrote ebb-remade-{vkey}.mp3    | dur={total_sec:5.1f}s | LUFS={lufs:6.2f} | pk={pk:.3f}")


def render_piece_so_far(vkey, vdata, ir_l, ir_r):
    ref = np.fromfile(REF_PIECE_F32, dtype="<f4").reshape(-1, 2).astype(np.float64)
    total_sec = 102.5
    n_samp = int(np.ceil(total_sec * SR))
    out = np.zeros((n_samp, 2), dtype=np.float64)
    out[:min(len(ref), n_samp)] = ref[:min(len(ref), n_samp)]

    # Render Ebb certain (21.5 s including open tail) in the band's room
    ebb_dur = total_sec - JOIN_SEC
    n_ebb = int(np.ceil(ebb_dur * SR))
    dry = np.zeros((n_ebb, 2), dtype=np.float64)
    wet = np.zeros((n_ebb, 2), dtype=np.float64)
    seed_base = {"U": 5300, "V": 5400, "W": 5500}[vkey]
    place_form(dry, wet, vdata["forms"]["certain"], 0.0, base_rate=1.0, repeats=1, seed=seed_base + 1)
    ebb_mix = finish_room(dry, wet, ir_l, ir_r)

    # Match Ebb's RMS (0..18.0 s) to -23.0 dB (right between Laying Out -23.16 and Noor -22.64 dB)
    active = ebb_mix[:int(18.0 * SR)]
    rms_now = float(np.sqrt(np.mean(active ** 2)) + 1e-12)
    target_rms = 10.0 ** (-23.0 / 20.0)
    ebb_mix *= (target_rms / rms_now)

    i0 = int(round(JOIN_SEC * SR))
    e0 = min(n_samp, i0 + len(ebb_mix))
    out[i0:e0] += ebb_mix[:e0 - i0]

    fo = int(0.30 * SR)
    out[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]

    out_path = os.path.join(HERE, f"piece-so-far-5-{vkey}.mp3")
    lufs, pk = export_mp3(out_path, out)
    ebb_rms_db = 20.0 * np.log10(float(np.sqrt(np.mean(out[i0:i0 + int(18.0 * SR)] ** 2)) + 1e-12))
    print(f"Wrote piece-so-far-5-{vkey}.mp3| dur={total_sec:5.1f}s | LUFS={lufs:6.2f} | EbbRMS={ebb_rms_db:6.2f} dB | pk={pk:.3f}")


def main():
    with open(VERSIONS_JSON, "r", encoding="utf-8") as f:
        doc = json.load(f)

    K.RNG = np.random.default_rng(20260510)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)

    args = sys.argv[1:]
    versions = ["U", "V", "W"]
    kinds = ["main", "remade", "piece"]
    if args:
        vs = [a for a in args if a in ("U", "V", "W")]
        ks = [a for a in args if a in ("main", "remade", "piece")]
        if vs:
            versions = vs
        if ks:
            kinds = ks

    for vkey in versions:
        vdata = doc["versions"][vkey]
        if "main" in kinds:
            render_main_sketch(vkey, vdata, ir_l, ir_r)
        if "remade" in kinds:
            render_remade_sketch(vkey, vdata, ir_l, ir_r)
        if "piece" in kinds:
            render_piece_so_far(vkey, vdata, ir_l, ir_r)


if __name__ == "__main__":
    main()
