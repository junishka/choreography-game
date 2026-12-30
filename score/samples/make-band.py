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
    return K.synth_voice_note(f, d, fade_out=bool(fade))

need = json.load(open(os.path.join(here, 'band-notes.json')))
RATE = {'marimba': '96k', 'voice': '80k', 'viola': '80k', 'horn': '80k'}
def make(rows, brights):
    out, seen = {}, set()
    for inst, midi, steps, prev, chord, fade, _ in sorted(rows, key=lambda r: (r[0], int(r[1]), -float(r[2]))):
        midi, steps, prev, fade = int(midi), float(steps), int(prev), int(fade); chord = int(chord) if chord != '' else None
        if brights == [1.0] and inst != 'marimba' and not fade and any(k[:2] == (inst, midi) and (abs(k[2] - steps) < 2.5 or steps < 4) for k in seen): continue # the company's short notes are cut from longer ones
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
    for t in existing.get(slot, {}).get(str(midi), []):
        if t.get('chord') == chord and bool(t.get('fade')) == bool(fade) and abs(t.get('dur', 0) - dur) < 0.08:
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
