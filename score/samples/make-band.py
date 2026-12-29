"""Makes band.js and band-company.js: the single notes of the arrangement 'band', and its room.
Every sound comes from the outside musician's own program (design/gemini-music/sketch/render_laying_out_v2.py), one note at a
time, at the lengths listed in band-notes.json. Needs numpy, scipy and ffmpeg. Run it from anywhere."""
import base64, importlib.util, json, os, subprocess
import numpy as np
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

def note(inst, midi, steps, prev, chord, fade, br):
    d, f = steps * STEP, hz(midi)
    if inst == 'marimba': return K.synth_marimba_note(f, .4, brightness=br)
    if inst == 'chord': return K.synth_organ1_chord(CHORDS[chord], d, fade_out=bool(fade), brightness=1.0)
    if inst == 'organ': return K.synth_organ1_chord([name(midi)], d)
    if inst == 'organ2': return K.synth_organ1_chord([name(midi)], d, brightness=1.5) # the second organ, a brighter stop of the first
    if inst == 'bassclar': return K.synth_bass_clarinet_note(f, d, fade_out=bool(fade))
    if inst == 'clarinet': return K.synth_clarinet_note(f, d, prev_freq=hz(prev) if prev else None, fade_out=bool(fade))
    if inst == 'viola': return K.synth_viola_note(f, d, fade_out=bool(fade))
    return K.synth_voice_note(f, d, fade_out=bool(fade))

need = json.load(open(os.path.join(here, 'band-notes.json')))
RATE = {'marimba': '96k', 'voice': '80k', 'viola': '80k'}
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
c1 = make(need['c1'], [.86, 1.12]); l, r = K.build_room_ir(rt60=1.85); room = pack(np.column_stack([l, r]), '256k', 2); c1['band-room'] = {'0': [{**room, 'cents': 0, 'dur': 2.4}]}
for f, s in (('band.js', c1), ('band-company.js', {k + '+': v for k, v in make(need['co'], [1.0]).items()})):
    open(os.path.join(here, f), 'w').write(head + 'export default ' + json.dumps(s) + ';\n')
    print(f, os.path.getsize(os.path.join(here, f)), {k: sum(map(len, v.values())) for k, v in s.items()})
