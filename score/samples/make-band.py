"""Makes band.js and band-company.js: the single notes of the arrangement 'band', and its room.
Every sound comes from the outside musician's own program (design/gemini-music/sketch/render_laying_out_v2.py), one note at a
time, at the lengths listed in band-notes.json. Needs numpy, scipy and ffmpeg. Run it from anywhere."""
import base64, importlib.util, json, os, subprocess
import numpy as np
from scipy import signal
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('sketch', os.path.join(here, '../../design/gemini-music/sketch/render_laying_out_v2.py'))
import sys; sys.dont_write_bytecode = True
K = importlib.util.module_from_spec(spec); spec.loader.exec_module(K)
SR, hz = K.SR, lambda m: 440 * 2 ** ((m - 69) / 12)
NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']; name = lambda m: NAMES[m % 12] + str(m // 12 - 1)
CHORDS = [K.ORG_CHORD_AM9, K.ORG_CHORD_FMAJ7, K.ORG_CHORD_D69, K.ORG_CHORD_G69]
STEP = .2 # seconds; two to a pulse

def pack(x, rate, chans=1):
    peak = abs(x).max(); y = x / peak * .85; m = y if y.ndim == 1 else y[:, 0]
    at = max(0, int(np.argmax(abs(m) > .85 * .012 * abs(m).max() / .85))) / SR # where a player that keeps the encoder's silence will find the start
    mp3 = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', str(chans), '-i', '-', '-c:a', 'libmp3lame', '-b:a', rate, '-f', 'mp3', '-'], input=y.astype('<f4').tobytes(), capture_output=True, check=True).stdout
    return {'data': 'data:audio/mpeg;base64,' + base64.b64encode(mp3).decode(), 'gain': round(float(peak / .85), 5), 'at': round(at, 4)}

def synth_french_horn_note(freq, dur, vel=1.0, prev_freq=None, fade_out=False, rng=None):
    """Warm pit French Horn (concert G2-A4), taken verbatim from design/chapter3/music/sketch/instruments.py."""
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
    """Single-player solo bowed viola (C3-G5), taken from design/chapter4/music/sketch/instruments4.py."""
    if rng is None:
        rng = K.RNG
    tail = 0.28 if not fade_out else 0.44
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    gate_n = int(max(dur - (0.045 if detached else 0.020), 0.08) * SR)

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

    if dur >= 0.58:
        vib_delay = 0.26 if dur >= 0.90 else 0.22
        vib_on = np.clip((t - vib_delay) / 0.34, 0.0, 1.0)
        vib_rate = 5.05 + rng.uniform(-0.22, 0.22)
        vib_depth = (13.0 if dur >= 0.90 else 9.0) * (1.0 - 0.35 * float(fade_out))
        vib = vib_depth * vib_on * np.sin(2.0 * np.pi * vib_rate * t + rng.uniform(0, 6.28))
    else:
        vib = np.zeros(n)

    slow_drift = K.butter_lowpass(rng.standard_normal(n), 2.5, order=2)
    slow_drift = 2.0 * slow_drift / (np.std(slow_drift) + 1e-9)
    f_inst = f_curve * (2.0 ** ((vib + slow_drift) / 1200.0))
    phase = 2.0 * np.pi * np.cumsum(f_inst) / SR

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

    pos = np.clip(t / max(dur, 0.15), 0.0, 1.0)
    if fade_out:
        bow_curve = 0.98 * (1.0 - 0.80 * (pos ** 1.15))
    elif dur >= 0.85:
        bow_curve = 0.78 + 0.28 * np.sin(np.pi * (pos ** 0.72))
    else:
        bow_curve = 0.92 + 0.12 * np.exp(-t / 0.18)

    bow_tex = K.butter_bandpass(rng.standard_normal(n), 8.0, 26.0, order=2)
    bow_tex = 0.035 * bow_tex / (np.std(bow_tex) + 1e-9)
    p_bow = np.clip(env * bow_curve * (1.0 + bow_tex), 0.0, 1.2)

    beta = 0.105 + rng.uniform(-0.008, 0.008)
    y = np.zeros(n, dtype=np.float64)
    max_h = min(22, int(0.42 * SR / max(freq, 60.0)))
    b_l, a_l = signal.butter(1, 18.0 / (0.5 * SR), btype="low")
    p_hi = np.clip(signal.lfilter(b_l, a_l, p_bow), 0.0, 1.2)

    for h in range(1, max_h + 1):
        hf = h * freq
        comb = abs(np.sinc(h * beta))
        base_w = (1.0 / (h ** 0.96)) * (0.30 + 0.70 * comb)
        warm_roll = 1.0 / (1.0 + (hf / 3750.0) ** 2.1)
        if h <= 2:
            h_env = p_bow ** 0.92
        elif h <= 6:
            h_env = (p_bow ** 0.68) * (p_hi ** 0.40)
        else:
            h_env = (p_hi ** (0.95 + 0.08 * min(h - 6, 8))) * (env ** 0.50)
        ph_off = rng.uniform(0.0, 0.35) if h > 1 else 0.0
        y += base_w * warm_roll * h_env * np.sin(h * phase + ph_off)

    bite_n = min(n, int(0.052 * SR))
    bite_noise = K.butter_bandpass(rng.standard_normal(bite_n), 1050.0, 3900.0, order=2)
    bite_env = np.exp(-np.arange(bite_n) / (0.015 * SR)) * np.minimum(1.0, np.arange(bite_n) / (0.0038 * SR))
    y[:bite_n] += 0.072 * bite_noise * bite_env

    rosin = K.butter_bandpass(rng.standard_normal(n), 1450.0, 4800.0, order=2)
    y += 0.022 * rosin * (p_bow ** 1.10)

    y = K.butter_highpass(y, 115.0, order=2)
    y = K.peaking_filter(y, 232.0, 3.6, 4.0)
    y = K.peaking_filter(y, 385.0, 3.0, 3.4)
    y = K.peaking_filter(y, 505.0, 2.8, 3.0)
    y = K.peaking_filter(y, 850.0, 1.8, -2.6)
    y = K.peaking_filter(y, 1320.0, 1.6, 2.0)
    y = K.peaking_filter(y, 2250.0, 1.6, 3.6)
    y = K.peaking_filter(y, 3800.0, 1.4, -1.6)
    y = K.butter_lowpass(y, 5000.0, order=2)

    reg_comp = np.clip((300.0 / max(freq, 125.0)) ** 0.16, 0.80, 1.16)
    return 0.34 * vel * reg_comp * y

def synth_pizz_cello_note(freq, dur, vel=1.0, damped=True, rng=None):
    """Thumb-plucked acoustic pit cello (C2-A3), taken from design/chapter4/music/sketch/instruments4.py."""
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
            y = y[:min(n, gate_n + damp_n + int(0.04 * SR))]
    else:
        fo = min(n, int(0.18 * SR))
        y[-fo:] *= np.linspace(1.0, 0.0, fo)

    reg_comp = np.clip((115.0 / max(freq, 62.0)) ** 0.14, 0.86, 1.18)
    return 0.52 * vel * reg_comp * y

def note(inst, midi, steps, prev, chord, fade, br):
    d, f = steps * STEP, hz(midi)
    if inst == 'marimba': return K.synth_marimba_note(f, .4, brightness=br)
    if inst == 'chord': return K.synth_organ1_chord(CHORDS[chord], d, fade_out=bool(fade), brightness=1.0)
    if inst == 'organ': return K.synth_organ1_chord([name(midi)], d)
    if inst == 'organ2': return K.synth_organ1_chord([name(midi)], d, brightness=1.5) # the second organ, a brighter stop of the first
    if inst == 'bassclar': return K.synth_bass_clarinet_note(f, d, fade_out=bool(fade))
    if inst == 'horn': return synth_french_horn_note(f, d, prev_freq=hz(prev) if prev else None, fade_out=bool(fade))
    if inst == 'clarinet': return K.synth_clarinet_note(f, d, prev_freq=hz(prev) if prev else None, fade_out=bool(fade))
    if inst == 'viola': return K.synth_viola_note(f, d, fade_out=bool(fade))
    if inst == 'soloviola': return synth_viola_remade_note(f, d, prev_freq=hz(prev) if prev else None, fade_out=bool(fade))
    if inst == 'cello': return synth_pizz_cello_note(f, d, damped=True)
    return K.synth_voice_note(f, d, fade_out=bool(fade))

need = json.load(open(os.path.join(here, 'band-notes.json')))
RATE = {'marimba': '96k', 'voice': '80k', 'viola': '80k', 'soloviola': '80k', 'horn': '80k', 'cello': '72k'}
def make(rows, brights):
    out, seen = {}, set()
    for inst, midi, steps, prev, chord, fade, _ in sorted(rows, key=lambda r: (r[0], int(r[1]), -float(r[2]))):
        midi, steps, prev, fade = int(midi), float(steps), int(prev), int(fade); chord = int(chord) if chord != '' else None
        if brights == [1.0] and inst not in ('marimba', 'soloviola', 'cello') and not fade and any(k[:2] == (inst, midi) and (abs(k[2] - steps) < 2.5 or steps < 4) for k in seen): continue # the company's short notes are cut from longer ones
        seen.add((inst, midi, steps if not fade else 99))
        for br in (brights if inst == 'marimba' else [None]):
            t = pack(note(inst, midi, steps, prev, chord, fade, br), RATE.get(inst, '72k')); t.update(dur=round(steps * STEP, 2), cents=0)
            if br: t['br'] = br
            if chord is not None: t['chord'] = chord
            if fade: t['fade'] = 1
            if inst == 'clarinet' and brights != [1.0]: t['prev'] = prev
            out.setdefault('band-' + inst, {}).setdefault(str(midi), []).append(t)
    return out
head = "// Made by make-band.py from the outside musician's own program. Single notes as MP3 inside the script, so that a page opened from a file can use them.\n"
def load_js(path):
    if not os.path.exists(path): return None
    s = open(path).read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])
def has_take(existing, slot, midi, dur, chord, fade):
    tol = 0.04 if slot in ('band-soloviola+', 'band-cello+') else 0.08
    for t in existing.get(slot, {}).get(str(midi), []):
        if t.get('chord') == chord and bool(t.get('fade')) == bool(fade) and abs(t.get('dur', 0) - dur) < tol:
            return True
    return False
rebuild = '--rebuild' in sys.argv
c1_path, co_path = os.path.join(here, 'band.js'), os.path.join(here, 'band-company.js')
if rebuild or not os.path.exists(c1_path):
    c1 = make(need['c1'], [.86, 1.12]); l, r = K.build_room_ir(rt60=1.85); room = pack(np.column_stack([l, r]), '256k', 2); c1['band-room'] = {'0': [{**room, 'cents': 0, 'dur': 2.4}]}
    open(c1_path, 'w').write(head + 'export default ' + json.dumps(c1) + ';\n')
    print('band.js', os.path.getsize(c1_path), {k: sum(map(len, v.values())) for k, v in c1.items()})
else:
    c1 = load_js(c1_path)
    print('band.js unchanged', os.path.getsize(c1_path))
if rebuild or not os.path.exists(co_path):
    co_all = make(need['co'], [1.0])
    for k, v in make(need.get('co_extra', []), [1.0]).items():
        for m, takes in v.items(): co_all.setdefault(k, {}).setdefault(m, []).extend(takes)
    co_out = {k + '+': v for k, v in co_all.items()}
else:
    co_out = load_js(co_path)
    added = 0
    for inst, midi, steps, prev, chord, fade, _ in need.get('co_extra', []):
        midi, steps, prev, fade = int(midi), float(steps), int(prev), int(fade); chord = int(chord) if chord != '' else None
        dur, slot = round(steps * STEP, 2), f'band-{inst}+'
        if has_take(co_out, slot, midi, dur, chord, fade): continue
        t = pack(note(inst, midi, steps, prev, chord, fade, None), RATE.get(inst, '72k')); t.update(dur=dur, cents=0)
        if chord is not None: t['chord'] = chord
        if fade: t['fade'] = 1
        co_out.setdefault(slot, {}).setdefault(str(midi), []).append(t)
        added += 1
    print('band-company.js appended', added, 'new takes')
open(co_path, 'w').write(head + 'export default ' + json.dumps(co_out) + ';\n')
print('band-company.js', os.path.getsize(co_path), {k: sum(map(len, v.values())) for k, v in co_out.items()})
