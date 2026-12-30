#!/usr/bin/env python3
"""
Renders all audio sketches for Chapter 3 (Mooring, Noor's half):
  - mooring-A.mp3, mooring-B.mp3, mooring-C.mp3
  - piece-so-far-A.mp3, piece-so-far-B.mp3, piece-so-far-C.mp3

Reads all Mooring notes, chords, and knuckle rhythms directly from ../versions.json
so the JSON file, the written tables, and the rendered sound cannot disagree.
Uses the band's own note makers and wooden hall impulse response from
repo/design/gemini-music/sketch/render_laying_out_v2.py.

Run from inside out/sketch/:
    python3 render_mooring.py
"""

import importlib.util
import json
import os
import re
import subprocess
import sys
from collections import defaultdict

import numpy as np
from scipy import signal

sys.dont_write_bytecode = True

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
OUT_DIR = os.path.abspath(os.path.join(HERE, ".."))
RUN_DIR = os.path.abspath(os.path.join(OUT_DIR, ".."))
VERSIONS_PATH = os.path.join(OUT_DIR, "versions.json")
BAND_SRC = os.path.join(
    RUN_DIR, "repo", "design", "gemini-music", "sketch", "render_laying_out_v2.py"
)
if not os.path.exists(BAND_SRC):  # as filed in the repository: design/chapter3/music/sketch
    BAND_SRC = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "gemini-music", "sketch", "render_laying_out_v2.py"))

import instruments as NEW_INST  # noqa: E402
import piano_sampler as PIANO  # noqa: E402

spec = importlib.util.spec_from_file_location("band_synth", BAND_SRC)
K = importlib.util.module_from_spec(spec)
spec.loader.exec_module(K)

SR = K.SR
PULSE_SEC = 0.4  # 150 pulses per minute
TARGET_LUFS = -19.6  # matched within 0.3 dB of ref_laying-out-certain (-19.5 LUFS)


def synth_knuckle(rng, accent=1.0, variation=0.0):
    """Wooden knuckle knock on a timber window frame (warm body + crisp skin/wood tap)."""
    dur = 0.19
    n = int(dur * SR)
    t = np.arange(n) / SR
    pitch_scale = 1.0 + 0.045 * variation

    # Hollow timber window-frame modes
    f1 = 168.0 * pitch_scale
    f2 = 408.0 * pitch_scale
    f3 = 740.0 * pitch_scale
    body = (
        0.78 * np.sin(2.0 * np.pi * f1 * t) * np.exp(-t / 0.026)
        + 0.34 * np.sin(2.0 * np.pi * f2 * t) * np.exp(-t / 0.014)
        + 0.14 * np.sin(2.0 * np.pi * f3 * t) * np.exp(-t / 0.007)
    )

    # Short finger-knuckle contact click
    click_n = min(n, int(0.018 * SR))
    noise = K.butter_bandpass(rng.standard_normal(click_n), 750.0, 2900.0, order=2)
    click = np.zeros(n)
    click[:click_n] = 0.42 * noise * np.exp(-np.arange(click_n) / (0.0028 * SR))

    att = np.minimum(1.0, t / 0.0014)
    y = (body + click) * att
    y = K.butter_highpass(y, 75.0, order=2)
    y = K.butter_lowpass(y, 3800.0, order=2)
    return 0.42 * accent * y


def build_bus(total_sec):
    total_samples = int(np.ceil(total_sec * SR))
    dry = np.zeros((total_samples, 2), dtype=np.float64)
    wet = np.zeros((total_samples, 2), dtype=np.float64)
    return dry, wet, total_samples


def place(dry, wet, x, start_sec, pan, gain, wet_send):
    K.add_mono_to_stereo(dry, x, start_sec, pan=pan, gain=gain)
    K.add_mono_to_stereo(wet, x, start_sec, pan=pan, gain=gain * wet_send)


def apply_room_and_master(dry, wet, ir_l, ir_r, total_samples):
    rev_l = signal.fftconvolve(wet[:, 0], ir_l, mode="full")[:total_samples]
    rev_r = signal.fftconvolve(wet[:, 1], ir_r, mode="full")[:total_samples]
    reverb = np.column_stack([0.90 * rev_l + 0.10 * rev_r, 0.90 * rev_r + 0.10 * rev_l])
    mix = dry + 0.74 * reverb

    mix[:, 0] = K.butter_highpass(mix[:, 0], 35.0, order=2)
    mix[:, 1] = K.butter_highpass(mix[:, 1], 35.0, order=2)
    mix[:, 0] = K.high_shelf(mix[:, 0], 1600.0, 0.9)
    mix[:, 1] = K.high_shelf(mix[:, 1], 1600.0, 0.9)

    fi = int(0.012 * SR)
    fo = int(0.45 * SR)
    if len(mix) > fi:
        mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    if len(mix) > fo:
        mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]
    return mix


def measure_lufs_array(mix):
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


def export_mp3(mix, mp3_path, target_lufs=TARGET_LUFS):
    current_lufs = measure_lufs_array(mix)
    gain_db = target_lufs - current_lufs
    scaled = mix * (10.0 ** (gain_db / 20.0))

    # Guarantee zero clipping (cap peak at -1.5 dBFS)
    peak = float(np.max(np.abs(scaled)))
    max_peak = 10.0 ** (-1.5 / 20.0)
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
            mp3_path,
        ],
        input=scaled.astype("<f4").tobytes(),
        check=True,
    )

    final_lufs = measure_lufs_array(scaled)
    final_peak = float(np.max(np.abs(scaled)))
    return final_lufs, final_peak


def get_pass_events(ver_data, ending=False, max_pulse=48.0):
    """Return per-instrument event lists from versions.json, applying stage_ending if asked."""
    insts = {k: list(v) for k, v in ver_data["instruments"].items()}
    if ending and "stage_ending" in ver_data:
        cut = ver_data["stage_ending"]["replace_from_pulse"]
        for k in insts:
            kept = [ev for ev in insts[k] if ev[0] < cut]
            repl = ver_data["stage_ending"]["instruments"].get(k, [])
            insts[k] = kept + list(repl)
    if max_pulse < 48.0:
        for k in insts:
            trimmed = []
            for start, length, note in insts[k]:
                if start < max_pulse:
                    trimmed.append([start, min(length, max_pulse - start), note])
            insts[k] = trimmed
    return insts


def render_mooring_pass(
    dry, wet, ver_id, ver_data, start_sec, pulse_sec=PULSE_SEC, ending=False, max_pulse=48.0, gain_scale=1.0
):
    """Render one pass of a Mooring version strictly from versions.json."""
    insts = get_pass_events(ver_data, ending=ending, max_pulse=max_pulse)

    # 1. Bass clarinet (Noor lead in A/B/C/E, or quiet low counterweight roots in F)
    bc_events = insts.get("bass_clarinet", [])
    last_bc_start = max((ev[0] for ev in bc_events), default=-1)
    for idx, (sp, lp, note) in enumerate(bc_events):
        freq = K.note_to_freq(note)
        dur = lp * pulse_sec
        is_end_note = ending and sp == last_bc_start
        if is_end_note:
            dur = max(dur, (6.4 if ver_id == "F" else 2.2) * pulse_sec)
        # Weighting: slightly fuller on 12-pulse downbeats and 3-pulse ones
        if sp % 12 == 0:
            vel = 1.04
        elif sp % 3 == 0:
            vel = 0.94
        else:
            vel = 0.85
        # Deep cellar floor landings (D3, G2, E2) speak with clear physical weight
        if freq < 150.0 and ver_id != "F":
            vel *= 1.10
        sig = K.synth_bass_clarinet_note(freq, dur, vel=vel, fade_out=is_end_note)
        bc_gain = {"A": 0.90, "B": 0.98, "C": 1.08, "E": 1.06, "F": 0.66}[ver_id] * gain_scale
        bc_pan = -0.34 if ver_id == "F" else -0.10
        bc_wet = 0.34 if ver_id == "F" else 0.26
        place(dry, wet, sig, start_sec + sp * pulse_sec, pan=bc_pan, gain=bc_gain, wet_send=bc_wet)

    # 2. Organ (Versions A and D): group simultaneous notes at same (start, length) into one chord render
    org_events = insts.get("organ", [])
    if org_events:
        grouped = defaultdict(list)
        for sp, lp, note in org_events:
            grouped[(sp, lp)].append(note)
        last_org_start = max((k[0] for k in grouped), default=-1)
        for (sp, lp), notes in sorted(grouped.items()):
            dur = lp * pulse_sec
            is_end_chord = ending and sp == last_org_start
            if is_end_chord:
                dur = max(dur, 6.4 * pulse_sec)
            vel = 0.92 if sp % 12 == 0 else 0.76
            if sp == 12:
                vel = 0.90  # clear hold on the lean, releases sharply before pulse 14
            sig = K.synth_organ1_chord(notes, dur, vel=vel, brightness=0.94, fade_out=is_end_chord)
            org_gain = 0.68 if ver_id == "D" else 0.72
            place(
                dry,
                wet,
                sig,
                start_sec + sp * pulse_sec,
                pan=-0.42,
                gain=org_gain * gain_scale,
                wet_send=0.40,
            )

    # 3. Marimba (Version B)
    mar_events = insts.get("marimba", [])
    for sp, lp, note in mar_events:
        freq = K.note_to_freq(note)
        dur = lp * pulse_sec
        if sp in (28, 40):
            vel = 1.08  # bare low wooden floor strikes during the two falls
            br = 0.98
            mg = 0.62
        elif sp % 12 == 0:
            vel = 0.92
            br = 0.94
            mg = 0.50
        elif sp % 3 == 0:
            vel = 0.80
            br = 0.88
            mg = 0.50
        else:
            vel = 0.64
            br = 0.84
            mg = 0.50
        sig = K.synth_marimba_note(freq, dur, vel=vel, brightness=br)
        place(
            dry,
            wet,
            sig,
            start_sec + sp * pulse_sec,
            pan=+0.46,
            gain=mg * gain_scale,
            wet_send=0.28,
        )

    # 4. Clarinet (Version C — quiet distant ghost partner answering in the gaps before count 8)
    cl_events = insts.get("clarinet", [])
    prev_f = None
    for sp, lp, note in cl_events:
        freq = K.note_to_freq(note)
        dur = lp * pulse_sec
        vel = 0.76 if sp == 12 else 0.70
        sig = K.synth_clarinet_note(freq, dur, vel=vel, prev_freq=prev_f, fade_out=(sp == 12))
        place(
            dry,
            wet,
            sig,
            start_sec + sp * pulse_sec,
            pan=+0.28,
            gain=0.40 * gain_scale,
            wet_send=0.52,
        )
        prev_f = freq

    # 5. French Horn (Version D — warm conical pit brass carrying Noor's counterweight line)
    fh_events = insts.get("french_horn", [])
    if fh_events:
        last_fh_start = max((ev[0] for ev in fh_events), default=-1)
        prev_f = None
        for idx, (sp, lp, note) in enumerate(fh_events):
            freq = K.note_to_freq(note)
            dur = lp * pulse_sec
            is_end_note = ending and sp == last_fh_start
            if is_end_note:
                dur = max(dur, 2.4 * pulse_sec)
            if sp % 12 == 0:
                vel = 1.04
            elif sp % 3 == 0:
                vel = 0.94
            else:
                vel = 0.86
            if freq < 155.0:
                vel *= 1.08
            # Break legato prev_freq across rests
            if idx > 0 and sp > fh_events[idx - 1][0] + fh_events[idx - 1][1] + 1e-6:
                prev_f = None
            sig = NEW_INST.synth_french_horn_note(
                freq, dur, vel=vel, prev_freq=prev_f, fade_out=is_end_note, rng=K.RNG
            )
            place(dry, wet, sig, start_sec + sp * pulse_sec, pan=-0.12, gain=0.92 * gain_scale, wet_send=0.36)
            prev_f = freq

    # 6. Nylon-String Acoustic Guitar (Version E — warm fingerpicked counterweight beside Bass Clarinet)
    gt_events = insts.get("guitar", [])
    if gt_events:
        last_gt_start = max((ev[0] for ev in gt_events), default=-1)
        for idx, (sp, lp, note) in enumerate(gt_events):
            freq = K.note_to_freq(note)
            dur = lp * pulse_sec
            # Let open arpeggio strings ring softly into the next string, EXCEPT
            # palm-mute cleanly before real rests (pulse 13 -> count 8 silence, 26 -> fall, 38 -> fall)
            next_sp = gt_events[idx + 1][0] if idx + 1 < len(gt_events) else 48.0
            gap_after = next_sp - (sp + lp)
            is_stage_tail = ending and sp >= 45
            if is_stage_tail:
                damped = False
                eff_dur = (48.0 - sp) * pulse_sec
            elif gap_after >= 0.9:
                # Explicit palm mute cleanly at the rest boundary (count 8 silence at 14!)
                damped = True
                eff_dur = lp * pulse_sec
            elif sp == 12:
                # Ring F2 gently through pulse 13, then palm-mute at pulse 14 with C3!
                damped = True
                eff_dur = 2.0 * pulse_sec
            else:
                # Natural fingerpicked overlap across adjacent strings (~2.2 pulses ring)
                damped = True
                eff_dur = min((14.0 - sp) if sp < 14 else (48.0 - sp), max(lp + 1.4, 2.2)) * pulse_sec

            if sp in (28, 40):
                vel = 1.04  # bare low open-string floor knocks
                gg = 0.56
            elif sp % 12 == 0:
                vel = 0.94
                gg = 0.46
            elif sp % 3 == 0:
                vel = 0.84
                gg = 0.46
            else:
                vel = 0.68
                gg = 0.46
            sig = NEW_INST.synth_guitar_note(freq, eff_dur, vel=vel, damped=damped, rng=K.RNG)
            place(dry, wet, sig, start_sec + sp * pulse_sec, pan=+0.34, gain=gg * gain_scale, wet_send=0.30)

    # 7. Motor-Off Vibraphone (Version F — ringing metal bars with felt damper pedal leading Noor's line)
    vb_events = insts.get("vibraphone", [])
    if vb_events:
        last_vb_start = max((ev[0] for ev in vb_events), default=-1)
        for idx, (sp, lp, note) in enumerate(vb_events):
            freq = K.note_to_freq(note)
            dur = lp * pulse_sec
            is_end_note = ending and sp == last_vb_start
            # Damper pedal snaps shut crisply on every rest (most dramatically at pulse 14 / count 8!)
            next_sp = vb_events[idx + 1][0] if idx + 1 < len(vb_events) else 48.0
            gap_after = next_sp - (sp + lp)
            damped = (not is_end_note) and (gap_after >= 0.5 or sp in (12, 26, 27, 28, 38, 39, 40))
            if sp % 12 == 0:
                vel = 1.04
            elif sp % 3 == 0 or sp in (28, 40):
                vel = 0.95
            else:
                vel = 0.84
            sig = NEW_INST.synth_vibraphone_note(
                freq, dur, vel=vel, damped=damped, fade_out=is_end_note, rng=K.RNG
            )
            place(dry, wet, sig, start_sec + sp * pulse_sec, pan=+0.12, gain=0.92 * gain_scale, wet_send=0.34)

    # 8. Recorded Upright Piano — Right Hand (Version G, Noor's line, built from repo/score/samples/piano-*.mp3)
    pr_events = insts.get("piano_right", [])
    if pr_events:
        last_pr_start = max((ev[0] for ev in pr_events), default=-1)
        for idx, (sp, lp, note) in enumerate(pr_events):
            dur = lp * pulse_sec
            is_end_note = ending and sp == last_pr_start
            if sp == 12:
                vel = 0.96  # clear bell-like top note on the lean
            elif sp in (28, 40):
                vel = 1.02  # heavy physical weight on both floor drops
            elif sp == 16:
                vel = 0.72  # bare, quiet, unadorned return on count 9 after count-8 silence
            elif sp % 12 == 0:
                vel = 0.94
            elif sp % 3 == 0:
                vel = 0.88
            else:
                vel = 0.80
            # Damper lifts crisply at count 8 (pulse 14) and on rests; natural undamped ring on stage end
            shut = 0.085 if sp == 12 else 0.105
            sig = PIANO.play_piano_note(note, dur, vel=vel, damped=(not is_end_note), shut_tau=shut)
            place(dry, wet, sig, start_sec + sp * pulse_sec, pan=+0.06, gain=0.96 * gain_scale, wet_send=0.32)

    # 9. Recorded Upright Piano — Left Hand (Version G, counterweight chords & sustain pedal)
    pl_events = insts.get("piano_left", [])
    if pl_events:
        grouped = defaultdict(list)
        for sp, lp, note in pl_events:
            grouped[(sp, lp)].append(note)
        last_pl_start = max((k[0] for k in grouped), default=-1)
        for (sp, lp), notes in sorted(grouped.items()):
            # Sustain pedal holds pulse 12's low F2-C3-A3 right through pulse 13, then snaps off at pulse 14!
            eff_lp = 2.0 if sp == 12 else lp
            dur = eff_lp * pulse_sec
            is_end_chord = ending and sp == last_pl_start
            if sp == 28:
                vel = 0.90  # bare hollow low D2 floor impact under RH D3
                lh_gain = 0.94
            elif sp == 12:
                vel = 0.72  # resonant low F2-C3-A3 lean counterweight
                lh_gain = 0.84
            elif sp == 13:
                vel = 0.54  # soft velocity layer inner C4-E4 lean shimmer (keeps count 7 alive!)
                lh_gain = 0.76
            elif sp % 12 == 0:
                vel = 0.62
                lh_gain = 0.82
            else:
                vel = 0.56
                lh_gain = 0.78
            shut = 0.085 if sp in (12, 13) else 0.11
            for j, note in enumerate(notes):
                sig = PIANO.play_piano_note(note, dur, vel=vel, damped=(not is_end_chord), shut_tau=shut)
                # Subtle natural 7 ms left-hand roll so chords breathe like a real hand
                place(
                    dry,
                    wet,
                    sig,
                    start_sec + sp * pulse_sec + j * 0.007,
                    pan=-0.16,
                    gain=lh_gain * gain_scale,
                    wet_send=0.34,
                )


def render_knuckles_pass(dry, wet, knuckle_pulses, start_sec, pulse_sec=PULSE_SEC, seed=401):
    rng = np.random.default_rng(seed)
    for p in knuckle_pulses:
        if p % 12 == 0:
            acc = 1.12
        elif p % 3 == 0:
            acc = 0.95
        elif p in (28, 28.5, 40, 40.5):
            acc = 1.04  # floor landings have natural weight in the hand
        else:
            acc = 0.76
        kn = synth_knuckle(rng, accent=acc, variation=float(rng.uniform(-1.0, 1.0)))
        place(dry, wet, kn, start_sec + p * pulse_sec, pan=-0.08, gain=1.05, wet_send=0.16)


def render_laying_out_phrase(dry, wet, start_sec, gain_scale=1.0):
    """44 pulses (17.6 s) of Laying Out (5+6 full phrase with tune) at 150 pulses/min."""
    bar_sec = 22 * PULSE_SEC  # 8.8 s
    count_sec = 2 * PULSE_SEC  # 0.8 s

    def marimba_bar(bar_idx, seq, gain, br):
        cur = start_sec + bar_idx * bar_sec
        for note, lc, vel in seq:
            d = lc * count_sec
            place(dry, wet, K.synth_marimba_note(K.note_to_freq(note), d, vel=vel, brightness=br), cur, +0.46, gain * gain_scale, 0.28)
            cur += d

    def organ_bar(bar_idx, seq, gain, br):
        cur = start_sec + bar_idx * bar_sec
        for notes, lc, vel in seq:
            d = lc * count_sec
            place(dry, wet, K.synth_organ1_chord(notes, d, vel=vel, brightness=br), cur, -0.42, gain * gain_scale, 0.40)
            cur += d

    def bass_bar(bar_idx, seq, gain):
        cur = start_sec + bar_idx * bar_sec
        for note, lc, vel in seq:
            d = lc * count_sec
            place(dry, wet, K.synth_bass_clarinet_note(K.note_to_freq(note), d, vel=vel), cur, -0.10, gain * gain_scale, 0.24)
            cur += d

    def tune_bar(bar_idx, seq, gain):
        cur = start_sec + bar_idx * bar_sec
        prev_f = None
        for note, lc, vel in seq:
            d = lc * count_sec
            if note is not None:
                f = K.note_to_freq(note)
                place(dry, wet, K.synth_clarinet_note(f, d, vel=vel, prev_freq=prev_f), cur, +0.10, gain * gain_scale, 0.34)
                prev_f = f
            else:
                prev_f = None
            cur += d

    # Bar 0 (Am9 -> Fmaj7, 22 pulses)
    marimba_bar(0, K.FIG_5_6_BAR1, 0.72, 1.04)
    organ_bar(0, K.ORG_5_6_BAR1, 0.62, 1.00)
    bass_bar(0, K.BASS_5_6_BAR1, 0.68)
    tune_bar(0, K.TUNE_BAR1, 0.96)
    place(dry, wet, K.synth_voice_note(K.note_to_freq("E5"), 6 * PULSE_SEC, 0.86), start_sec + 10 * PULSE_SEC, +0.36, 0.44 * gain_scale, 0.58)

    # Bar 1 (D6/9 -> G6/9, 22 pulses)
    marimba_bar(1, K.FIG_5_6_BAR2, 0.80, 1.12)
    organ_bar(1, K.ORG_5_6_BAR2, 0.70, 1.10)
    bass_bar(1, K.BASS_5_6_BAR2, 0.76)
    tune_bar(1, K.TUNE_BAR2, 1.04)
    place(dry, wet, K.synth_viola_note(K.note_to_freq("A4"), 10 * PULSE_SEC, 0.88), start_sec + bar_sec, -0.52, 0.58 * gain_scale, 0.48)
    place(dry, wet, K.synth_viola_note(K.note_to_freq("B4"), 12 * PULSE_SEC, 0.92), start_sec + bar_sec + 10 * PULSE_SEC, -0.52, 0.60 * gain_scale, 0.48)
    place(dry, wet, K.synth_voice_note(K.note_to_freq("E5"), 6 * PULSE_SEC, 0.90), start_sec + bar_sec + 10 * PULSE_SEC, +0.36, 0.48 * gain_scale, 0.58)


def render_herring_phrase(dry, wet, start_sec, gain_scale=1.0):
    """52 pulses (20.8 s, 4 x 13) of Herring at 150 pulses/min, matching TUNE_SEVEN[1] and herring-certain."""
    chords = [
        ("A2", K.ORG_CHORD_AM9, ["A3", "C4", "E4", "G4", "B4"], ["E4", "C4"]),
        ("F2", K.ORG_CHORD_FMAJ7, ["F3", "A3", "C4", "E4", "A4"], ["C4", "E4"]),
        ("D2", K.ORG_CHORD_D69, ["D3", "A3", "B3", "E4", "F#4"], ["F#4", "B3"]),
        ("G2", K.ORG_CHORD_G69, ["G3", "B3", "D4", "E4", "A4"], ["D4", "A4"]),
    ]
    herring_tune = [
        [("C5", 3), ("D5", 3), ("E5", 3), ("G5", 3), (None, 1)],
        [("E5", 6), ("D5", 3), ("C5", 3), (None, 1)],
        [("D5", 3), ("B4", 3), ("A4", 3), ("E5", 3), (None, 1)],
        [("D5", 6), ("B4", 3), ("A4", 3), (None, 1)],
    ]
    mar_order = [0, 2, 4, 3, 1]

    for c_idx in range(4):
        c_start = start_sec + c_idx * 13 * PULSE_SEC
        bass_n, org_ch, mp, viola_pair = chords[c_idx]

        # Accompaniment on pulses 0..11 in four threes (pulse 12 is completely empty)
        for g_idx in range(4):
            gp = g_idx * 3
            t_g = c_start + gp * PULSE_SEC
            first = g_idx == 0
            # Low bass clarinet & organ anchor on each 3-pulse group
            bc_vel = 0.88 if first else 0.64
            place(dry, wet, K.synth_bass_clarinet_note(K.note_to_freq(bass_n), 2.7 * PULSE_SEC, vel=bc_vel), t_g, -0.10, 0.56 * gain_scale, 0.24)
            place(dry, wet, K.synth_organ1_chord(org_ch, 2.7 * PULSE_SEC, vel=0.72 if first else 0.56, brightness=0.98), t_g, -0.42, 0.46 * gain_scale, 0.40)
            # Viola inner harmony on groups 0 and 2 (5.7 pulses, releases before pulse 12)
            if g_idx in (0, 2):
                vn = viola_pair[g_idx // 2]
                place(dry, wet, K.synth_viola_note(K.note_to_freq(vn), 5.6 * PULSE_SEC, vel=0.80), t_g, -0.52, 0.44 * gain_scale, 0.48)
            # Crisp marimba pulse on pulses 0..11
            for j in range(3):
                mn = mp[mar_order[j % 5]]
                mv = 0.88 if (first and j == 0) else (0.72 if j == 0 else 0.54)
                place(dry, wet, K.synth_marimba_note(K.note_to_freq(mn), PULSE_SEC, vel=mv, brightness=1.02), c_start + (gp + j) * PULSE_SEC, +0.46, 0.60 * gain_scale, 0.28)

        # Clarinet tune
        cur = c_start
        prev_f = None
        for note, lp in herring_tune[c_idx]:
            d = lp * PULSE_SEC
            if note is not None:
                f = K.note_to_freq(note)
                vel = 0.96 if cur == c_start else 0.88
                place(dry, wet, K.synth_clarinet_note(f, d - 0.04, vel=vel, prev_freq=prev_f), cur, +0.10, 0.94 * gain_scale, 0.34)
                prev_f = f
            else:
                prev_f = None
            cur += d


def render_all():
    with open(VERSIONS_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    K.RNG = np.random.default_rng(20260301)
    ir_l, ir_r = K.build_room_ir(rt60=1.85)

    # Shared exact layout for mooring-A.mp3, mooring-B.mp3, mooring-C.mp3:
    #   0.0 s : Knuckles alone (1 full 48-pulse round = 19.2 s)
    #  20.4 s : Full speed pass 1 (48 pulses = 19.2 s)
    #  39.6 s : Full speed pass 2 without break (48 pulses = 19.2 s, seamless loop join!)
    #  58.8 s : Full speed pass 3 without break, with stage ending (48 pulses = 19.2 s + 2.4 s tail)
    #  80.4 s : First two threes at learning speed (rate = 0.75, 12 pulses = 6.4 s + 2.2 s tail)
    #  Total  : 89.0 s
    T_KNUCKLES = 0.0
    T_PASS1 = 20.4
    T_PASS2 = T_PASS1 + 48 * PULSE_SEC  # 39.6 s
    T_PASS3 = T_PASS2 + 48 * PULSE_SEC  # 58.8 s
    T_LEARN = T_PASS3 + 48 * PULSE_SEC + 2.4  # 80.4 s
    LEARN_PULSE = PULSE_SEC / 0.75  # 0.533333... s
    TOTAL_MOORING = T_LEARN + 12 * LEARN_PULSE + 2.2  # 89.0 s

    # Shared exact layout for piece-so-far-A/B/C.mp3 (all at 150 pulses/min = 0.4 s/pulse):
    #   0.0 s : Laying Out (44 pulses = 17.6 s)
    #  17.6 s : Herring (52 pulses = 20.8 s)
    #  38.4 s : Mooring (48 pulses = 19.2 s, stage ending + 2.4 s room tail)
    #  Total  : 60.0 s
    T_LAYING = 0.0
    T_HERRING = 44 * PULSE_SEC  # 17.6 s
    T_MOORING = (44 + 52) * PULSE_SEC  # 38.4 s
    TOTAL_PIECE = (44 + 52 + 48) * PULSE_SEC + 2.4  # 60.0 s

    print(
        f"Mooring sketch layout: knuckles={T_KNUCKLES:.1f}s, pass1={T_PASS1:.1f}s, "
        f"pass2={T_PASS2:.1f}s, pass3_end={T_PASS3:.1f}s, learn={T_LEARN:.1f}s, total={TOTAL_MOORING:.1f}s"
    )
    print(
        f"Piece-so-far layout: laying_out={T_LAYING:.1f}s, herring={T_HERRING:.1f}s, "
        f"mooring={T_MOORING:.1f}s, total={TOTAL_PIECE:.1f}s"
    )

    all_ids = ["A", "B", "C", "D", "E", "F", "G"]
    wanted = sys.argv[1:] if len(sys.argv) > 1 else all_ids
    for ver_id in wanted:
        idx = all_ids.index(ver_id)
        ver_data = data["versions"][ver_id]

        # 1) mooring-<X>.mp3
        K.RNG = np.random.default_rng(202610 + idx)
        dry, wet, n_samp = build_bus(TOTAL_MOORING)
        render_knuckles_pass(dry, wet, ver_data["knuckles"], T_KNUCKLES, PULSE_SEC, seed=500 + idx)
        render_mooring_pass(dry, wet, ver_id, ver_data, T_PASS1, PULSE_SEC, ending=False)
        render_mooring_pass(dry, wet, ver_id, ver_data, T_PASS2, PULSE_SEC, ending=False)
        render_mooring_pass(dry, wet, ver_id, ver_data, T_PASS3, PULSE_SEC, ending=True)
        render_mooring_pass(dry, wet, ver_id, ver_data, T_LEARN, LEARN_PULSE, ending=False, max_pulse=12.0)

        mix = apply_room_and_master(dry, wet, ir_l, ir_r, n_samp)
        out_mp3 = os.path.join(HERE, f"mooring-{ver_id}.mp3")
        lufs, pk = export_mp3(mix, out_mp3)
        print(f"Wrote {out_mp3} | LUFS={lufs:.2f} | peak={pk:.3f} ({20*np.log10(pk):.2f} dBFS)")

        # 2) piece-so-far-<X>.mp3
        K.RNG = np.random.default_rng(202620 + idx)
        dry2, wet2, n_samp2 = build_bus(TOTAL_PIECE)
        render_laying_out_phrase(dry2, wet2, T_LAYING, gain_scale=1.0)
        render_herring_phrase(dry2, wet2, T_HERRING, gain_scale=0.96)
        # Keep A..F exactly as rendered; calibrate G so Mooring enters level with Herring
        mooring_rel = {"A": 1.08, "B": 1.06, "C": 1.18, "D": 0.95, "E": 1.06, "F": 1.05, "G": 2.18}[ver_id]
        render_mooring_pass(dry2, wet2, ver_id, ver_data, T_MOORING, PULSE_SEC, ending=True, gain_scale=mooring_rel)

        mix2 = apply_room_and_master(dry2, wet2, ir_l, ir_r, n_samp2)
        out_piece = os.path.join(HERE, f"piece-so-far-{ver_id}.mp3")
        lufs2, pk2 = export_mp3(mix2, out_piece)
        print(f"Wrote {out_piece} | LUFS={lufs2:.2f} | peak={pk2:.3f} ({20*np.log10(pk2):.2f} dBFS)")


if __name__ == "__main__":
    render_all()
