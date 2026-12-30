#!/usr/bin/env python3
"""
Verification script for Job A ('top-herring' + wait/go) and Job B (recut 'herring-certain' & 'herring-remade').
Checks join times, empty thirteenth pulses, ending silence, clipping, stretch loudness vs baseline,
exact wait time shifts, and before/after regression across 10 untouched cues.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import numpy as np

OUT = os.path.dirname(os.path.abspath(__file__))
SR = 44100

def read_f32(name):
    return np.fromfile(os.path.join(OUT, name), '<f4').reshape(-1, 2)

def read_json(name):
    return json.load(open(os.path.join(OUT, name)))

def rms_db(x):
    if len(x) == 0:
        return -180.0
    return float(20.0 * np.log10(np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-12))

def measure_lufs(f32_path):
    res = subprocess.run(
        ['ffmpeg', '-nostats', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2',
         '-i', f32_path, '-af', 'ebur128', '-f', 'null', '-'],
        capture_output=True, text=True, check=True
    )
    vals = re.findall(r'I:\s+(-?[\d.]+)', res.stderr)
    return float(vals[-1]) if vals else float('nan')

def measure_lufs_slice(arr):
    raw = arr.astype('<f4').tobytes()
    res = subprocess.run(
        ['ffmpeg', '-nostats', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2',
         '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
        input=raw, capture_output=True, check=True
    )
    vals = re.findall(r'I:\s+(-?[\d.]+)', res.stderr.decode('utf-8', 'ignore'))
    return float(vals[-1]) if vals else float('nan')

failures = []
def check(cond, msg):
    status = 'PASS' if cond else 'FAIL'
    print(f'  [{status}] {msg}')
    if not cond:
        failures.append(msg)

# 1. BASELINE REFERENCES
print('=== 1. BASELINE REFERENCE LOUDNESS (untouched base/score.js) ===')
base_lo = read_f32('_base_stage_restored.f32')
base_lo_j = read_json('_base_stage_restored.json')
base_lo_t0 = min(n['grid'] for n in base_lo_j)
base_lo_slice = base_lo[int(base_lo_t0 * SR):int((base_lo_t0 + 27.333333) * SR)]
base_lo_rms = rms_db(base_lo_slice)
base_lo_lufs = measure_lufs_slice(base_lo_slice)

base_he = read_f32('_base_six_herring-certain.f32')
base_he_j = read_json('_base_six_herring-certain.json')
base_he_t0 = min(n['grid'] for n in base_he_j)
base_he_slice = base_he[int(base_he_t0 * SR):int((base_he_t0 + 39 * 0.4 / 1.101) * SR)]
base_he_rms = rms_db(base_he_slice)
base_he_lufs = measure_lufs_slice(base_he_slice)

print(f'  laying-out-certain (0..27.333s): RMS = {base_lo_rms:6.2f} dB, LUFS = {base_lo_lufs:5.1f}')
print(f'  herring-certain    (0..14.169s): RMS = {base_he_rms:6.2f} dB, LUFS = {base_he_lufs:5.1f}')

# 2. TOP-HERRING (NO WAITS)
print('\n=== 2. TOP-HERRING (NO WAITS): TIMING, JOINS, EMPTY 13THS, LOUDNESS, ENDING ===')
th = read_f32('top-herring.f32')
th_j = read_json('top-herring.json')
t0 = min(n['grid'] for n in th_j)
th_pk = float(np.abs(th).max())
th_lufs = measure_lufs(os.path.join(OUT, 'top-herring.f32'))

lo_notes = [n for n in th_j if n.get('stretch') == 'laying-out']
ri_notes = [n for n in th_j if n.get('stretch') == 'rise']
he_notes = [n for n in th_j if n.get('stretch') == 'herring']

rise_grid = min(n['grid'] for n in ri_notes) - t0
rise_t0 = min(n['t0'] for n in ri_notes) - min(n['t0'] for n in lo_notes)
herr_grid = min(n['grid'] for n in he_notes) - t0
herr_t0 = min(n['t0'] for n in he_notes) - min(n['t0'] for n in lo_notes)
end_grid = max(n['grid'] for n in he_notes) - t0

check(abs(rise_grid - 27.333333) < 0.010, f'Getting up count 1 grid = {rise_grid:.4f}s (target 27.3333s, err {(rise_grid-27.333333)*1000:+.2f} ms)')
check(abs(rise_t0 - 27.333333) < 0.010, f'Getting up count 1 sounding t0 = {rise_t0:.4f}s (err {(rise_t0-27.333333)*1000:+.2f} ms)')
check(abs(herr_grid - 33.466667) < 0.010, f'Herring count 1 grid = {herr_grid:.4f}s (target 33.4667s, err {(herr_grid-33.466667)*1000:+.2f} ms)')
check(abs(herr_t0 - 33.466667) < 0.010, f'Herring count 1 sounding t0 = {herr_t0:.4f}s (err {(herr_t0-33.466667)*1000:+.2f} ms)')
check(abs(end_grid - 47.633333) < 0.010, f'Herring last count end / cadence = {end_grid:.4f}s (target 47.6333s, err {(end_grid-47.633333)*1000:+.2f} ms)')
check(th_pk < 0.95, f'No clipping: peak = {th_pk:.4f} (< 0.95), whole LUFS = {th_lufs:.1f}')

# Audio onset check around Join 1 (27.333s) and Join 2 (33.467s)
for label, jt in [('Join 1 (rise)', t0 + 27.333333), ('Join 2 (herring)', t0 + 33.466667)]:
    pre_rms = rms_db(th[int((jt - 0.12) * SR):int((jt - 0.01) * SR)])
    post_rms = rms_db(th[int((jt + 0.01) * SR):int((jt + 0.18) * SR)])
    check(post_rms > pre_rms + 3.0, f'{label} audio breath->attack at {jt-t0:.3f}s: pre={pre_rms:.1f} dB -> post={post_rms:.1f} dB ({post_rms-pre_rms:+.1f} dB)')

# Stretch loudness vs baseline
for label, a, b, ref_rms, ref_lufs, ref_name in [
    ('laying-out', 0.0, 27.333333, base_lo_rms, base_lo_lufs, 'laying-out-certain'),
    ('rise', 27.333333, 33.466667, base_lo_rms, base_lo_lufs, 'laying-out-certain'),
    ('herring', 33.466667, 47.635604, base_he_rms, base_he_lufs, 'herring-certain'),
]:
    sl = th[int((t0 + a) * SR):int((t0 + b) * SR)]
    r, lu = rms_db(sl), measure_lufs_slice(sl)
    check(abs(r - ref_rms) < 3.0, f'Stretch {label:10s} loudness: RMS={r:6.2f} dB ({r-ref_rms:+.2f} vs {ref_name}), LUFS={lu:5.1f} ({lu-ref_lufs:+.1f})')

# Empty 13th pulses in top-herring
h_p = 0.4 / 1.101
for bar in (0, 1, 2):
    p12 = t0 + 33.466667 + (bar * 13 + 12) * h_p
    notes_on = [n for n in he_notes if abs(n['grid'] - p12) < 0.05]
    bar_rms = rms_db(th[int((p12 - 3 * h_p) * SR):int((p12 - 0.1 * h_p) * SR)])
    p12_rms = rms_db(th[int((p12 + 0.08) * SR):int((p12 + h_p - 0.02) * SR)])
    check(len(notes_on) == 0 and (p12_rms - bar_rms) <= -9.0,
          f'top-herring bar {bar} 13th pulse (@{p12-t0:.3f}s): notes={len(notes_on)}, bar={bar_rms:.1f} dB, p12={p12_rms:.1f} dB (drop {p12_rms-bar_rms:+.1f} dB)')

# Final silence after room tail
end_sil = th[int((t0 + end_grid + 5.2) * SR):]
check(rms_db(end_sil) < -65.0, f'top-herring post-tail silence (> {end_grid+5.2:.1f}s): RMS={rms_db(end_sil):.1f} dB, peak={float(np.abs(end_sil).max()):.5f}')

# 3. TOP-HERRING-WAITS
print('\n=== 3. TOP-HERRING-WAITS: EXACT SHIFT TEST & VAMP CHECK ===')
tw = read_f32('top-herring-waits.f32')
tw_j = read_json('top-herring-waits.json')
tw0 = min(n['grid'] for n in tw_j)
tw_pk = float(np.abs(tw).max())

w1_exp = 3 * 0.8                          # 2.400000 s (3 counts in Laying Out)
w2_exp = 2 * (184 / 5 / 30)               # 2.453333 s (2 counts in Getting Up)
w3_exp = 4 * (1.2 / 1.101)                # 4.359673 s (4 counts in Herring)
tot_w = w1_exp + w2_exp + w3_exp          # 9.213006 s

tw_ri = [n for n in tw_j if n.get('stretch') == 'rise' and not n.get('vamp')]
tw_he = [n for n in tw_j if n.get('stretch') == 'herring' and not n.get('vamp')]
tw_rise_grid = min(n['grid'] for n in tw_ri) - tw0
tw_herr_grid = min(n['grid'] for n in tw_he) - tw0
tw_end_grid = max(n['grid'] for n in tw_he) - tw0

check(abs((tw_rise_grid - rise_grid) - w1_exp) < 0.001,
      f'Rise shift = {tw_rise_grid - rise_grid:.6f}s (expected 3 LO counts = {w1_exp:.6f}s, err {((tw_rise_grid-rise_grid)-w1_exp)*1000:+.3f} ms)')
check(abs((tw_herr_grid - herr_grid) - (w1_exp + w2_exp)) < 0.001,
      f'Herring shift = {tw_herr_grid - herr_grid:.6f}s (expected W1+W2 = {w1_exp+w2_exp:.6f}s, err {((tw_herr_grid-herr_grid)-(w1_exp+w2_exp))*1000:+.3f} ms)')
check(abs((tw_end_grid - end_grid) - tot_w) < 0.001,
      f'Ending shift = {tw_end_grid - end_grid:.6f}s (expected W1+W2+W3 = {tot_w:.6f}s, err {((tw_end_grid-end_grid)-tot_w)*1000:+.3f} ms)')
check(tw_pk < 0.95, f'No clipping in waits render: peak = {tw_pk:.4f}, LUFS = {measure_lufs(os.path.join(OUT, "top-herring-waits.f32")):.1f}')

# Verify each vamp has 0 tune notes and sits quietly below its stretch
for st, v_start, v_dur, ref_r in [
    ('laying-out', 11.200000, w1_exp, base_lo_rms),
    ('rise', 29.733333 + 2 * (184/5/30), w2_exp, base_lo_rms),
    ('herring', 38.320000 + 6 * (1.2/1.101), w3_exp, base_he_rms),
]:
    v_notes = [n for n in tw_j if n.get('stretch') == st and n.get('vamp')]
    v_tune = [n for n in v_notes if n.get('tune') or n.get('inst') == 'band-clarinet']
    v_rms = rms_db(tw[int((tw0 + v_start + 0.15) * SR):int((tw0 + v_start + v_dur - 0.1) * SR)])
    check(len(v_notes) > 0 and len(v_tune) == 0 and v_rms < ref_r - 2.5,
          f'Vamp in {st:10s} ({v_start:.2f}..{v_start+v_dur:.2f}s): notes={len(v_notes)}, tune_notes={len(v_tune)}, RMS={v_rms:.1f} dB ({v_rms-ref_r:+.1f} dB vs band)')

# Check empty 13th pulses in top-herring-waits (shifted by W1+W2 before Wait 3, and W1+W2+W3 after Wait 3)
for bar, extra_w in [(0, w1_exp + w2_exp), (1, tot_w), (2, tot_w)]:
    p12 = tw0 + 33.466667 + extra_w + (bar * 13 + 12) * h_p
    notes_on = [n for n in tw_he if abs(n['grid'] - p12) < 0.05]
    bar_rms = rms_db(tw[int((p12 - 3 * h_p) * SR):int((p12 - 0.1 * h_p) * SR)])
    p12_rms = rms_db(tw[int((p12 + 0.08) * SR):int((p12 + h_p - 0.02) * SR)])
    check(len(notes_on) == 0 and (p12_rms - bar_rms) <= -9.0,
          f'top-herring-waits bar {bar} 13th pulse (@{p12-tw0:.3f}s): notes={len(notes_on)}, drop={p12_rms-bar_rms:+.1f} dB')

# 4. JOB B: HERRING-CERTAIN AND HERRING-REMADE
print('\n=== 4. JOB B: RECUT HERRING-CERTAIN AND HERRING-REMADE ===')
for name, rate, exp_len in [('herring-certain', 1.101, 39 * 0.4 / 1.101), ('herring-remade', 0.734, 39 * 0.4 / 0.734)]:
    Y = read_f32(f'{name}.f32')
    J = read_json(f'{name}.json')
    yt0 = min(n['grid'] for n in J)
    ylast = max(n['grid'] for n in J) - yt0
    p_sec = 0.4 / rate
    pk = float(np.abs(Y).max())
    sl = Y[int(yt0 * SR):int((yt0 + exp_len) * SR)]
    r, lu = rms_db(sl), measure_lufs_slice(sl)
    tail = Y[int((yt0 + exp_len + 6.5) * SR):]
    tail_rms, tail_pk = rms_db(tail), float(np.abs(tail).max())
    check(abs(ylast - exp_len) < 0.005, f'{name:15s}: 13 counts length = {ylast:.4f}s (expected {exp_len:.4f}s)')
    check(pk < 0.95, f'{name:15s}: no clipping (peak={pk:.4f}), active RMS={r:.2f} dB ({r-base_he_rms:+.2f} vs base), active LUFS={lu:.1f}')
    check(tail_rms < -75.0, f'{name:15s}: silence after tail (> {exp_len+6.5:.1f}s): RMS={tail_rms:.1f} dB, peak={tail_pk:.6f}')
    for bar in (0, 1, 2):
        p12 = yt0 + (bar * 13 + 12) * p_sec
        notes_on = [n for n in J if abs(n['grid'] - p12) < 0.05]
        bar_rms = rms_db(Y[int((p12 - 3 * p_sec) * SR):int((p12 - 0.1 * p_sec) * SR)])
        p12_rms = rms_db(Y[int((p12 + 0.08) * SR):int((p12 + p_sec - 0.02) * SR)])
        check(len(notes_on) == 0 and (p12_rms - bar_rms) <= -9.0,
              f'{name:15s} bar {bar} 13th pulse (@{p12-yt0:.3f}s): notes={len(notes_on)}, bar={bar_rms:.1f} dB, p12={p12_rms:.1f} dB (drop {p12_rms-bar_rms:+.1f} dB)')

# 5. BEFORE/AFTER REGRESSION PROOF
print('\n=== 5. BEFORE/AFTER REGRESSION PROOF (base/ vs repo/) ===')
print('  Note: Chromium OfflineAudioContext ConvolverNode has float32 non-determinism between identical runs:')
for r in ('b_sketch', 'six_learn-herring', 'six_mooring-noor-certain'):
    a = read_f32(f'_base_{r}.f32'); b = read_f32(f'_base2_{r}.f32')
    ja = open(os.path.join(OUT, f'_base_{r}.json'), 'rb').read()
    jb = open(os.path.join(OUT, f'_base2_{r}.json'), 'rb').read()
    print(f'    base vs base2 {r:26s}: max_abs={float(np.max(np.abs(a-b))):.3e}, rms_diff={float(np.sqrt(np.mean((a-b)**2))):.3e}, json_identical={ja==jb}')

regs = ['b_sketch', 'stage_restored', 'stage_remade', 'stage_marked-tram',
        'six_mooring-noor-certain', 'six_ebb-certain', 'six_holding-certain',
        'six_learn-herring', 'six_shoal', 'six_count-lost']
for r in regs:
    a = read_f32(f'_base_{r}.f32'); b = read_f32(f'_repo_{r}.f32')
    ja = open(os.path.join(OUT, f'_base_{r}.json'), 'rb').read()
    jb = open(os.path.join(OUT, f'_repo_{r}.json'), 'rb').read()
    max_d = float(np.max(np.abs(a - b)))
    rms_d = float(np.sqrt(np.mean((a - b) ** 2)))
    check(ja == jb and max_d < 2e-5, f'{r:26s}: json_byte_identical={ja==jb}, f32 max_abs={max_d:.3e}, rms_diff={rms_d:.3e}')

print(f'\n=== SUMMARY: {len(failures)} failures ===')
if failures:
    for f in failures:
        print('  FAILED:', f)
    sys.exit(1)
print('ALL CHECKS PASSED.')
