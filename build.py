#!/usr/bin/env python3
"""Put figure.js, dances.js, page.js and one motion file into a single page.
   python3 build.py motion/motion.json index.html
   python3 build.py motion/motion.json cg.html --cg     (the earlier painted look, for comparison)"""
import base64, json, re, sys
from pathlib import Path
here = Path(__file__).resolve().parent / 'src'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(args) != 2: sys.exit(__doc__)
text = Path(args[0]).read_text(); m = json.loads(text); n, k = m['frameCount'], len(m['joints'])
for key, want in (('data', n * k * 6), ('confidence', n), ('fingers', n * 4), ('point', n * 2), ('handConfidence', n * 2)):
    if key in m and len(base64.b64decode(m[key])) != want: sys.exit(f'{args[0]}: "{key}" has the wrong length')
text = text.replace('</', '<\\/')
if '--cg' in sys.argv: page = (here / 'cg.html').read_text()
else:
    page = (here / 'page.html').read_text()
    for mark, name in (('/*FIGURE*/', 'figure.js'), ('/*DANCES*/', 'dances.js'), ('/*PAGE*/', 'page.js')):
        code = (here / name).read_text(); code = re.sub(r'^import .*?;\n', '', code, flags=re.M); code = re.sub(r'^export \{JOINT.*?\};\n', '', code, flags=re.M); code = re.sub(r'^export ', '', code, flags=re.M)
        page = page.replace(mark, code)
if page.count('__MOTION__') != 1: sys.exit('the page must hold __MOTION__ once')
Path(args[1]).write_text(page.replace('__MOTION__', text))
print(f'{args[1]}: {n} frames, {n / m["fps"]:.1f} s, {len(m["segments"])} takes, motion v{m["version"]}')
