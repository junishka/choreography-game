# python3 -I tools/sets/cut.py : real things from art-sources, turned the way they hang and saved where a drawing was. Played with ?art=cut, or ?art=box+cut in the generated room.
# Only pictures, sizes and places go into the game. What each thing is and whose collection it is in stays in art-sources/CREDITS.md
import glob, json, os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); A = R + '/art-sources/'; OUT = R + '/play/art/'; os.makedirs(OUT + 'cut', exist_ok=True); ent = {}
get = lambda n, box=None: (lambda im: im.crop(box) if box else im)(Image.open(A + n).convert('RGBA'))
turn = lambda im, a: (lambda r: r.crop(r.getbbox()))(im.rotate(a, Image.BICUBIC, expand=True))
def save(id, im, w, **o): k = min(1, w * 900 / im.width); im.resize((max(1, round(im.width * k)), round(im.height * k)), Image.LANCZOS).save(OUT + 'cut/' + id + '.webp', quality=90, method=6); ent['cut/' + id] = {'file': 'cut/' + id + '.webp', 'w': w, **o}
p = get('footwear/met-156377.png'); W, H = p.size; under, over = p.crop((int(W * .295), 0, W, int(H * .425))), p.crop((0, int(H * .415), int(W * .71), H))
a, b = turn(under, 94), turn(over, -68); k = .92 * a.height / b.height; b = b.resize((int(b.width * k), int(b.height * k)), Image.LANCZOS)
pair = Image.new('RGBA', (a.width + b.width - 30, max(a.height, b.height) + 40)); pair.alpha_composite(b, (0, 40)); pair.alpha_composite(a, (b.width - 30, 0)); save('nail-pair', pair, .32, x=.16, y=.01, tape='top') # the two of them, one from each side
save('eighth', over, .34, y=.19); plastic, wood = get('footwear/nmaahc-2007-3-982ab-v5.png'), turn(get('tools/met-102282.png'), 90)
for i in range(8): save(f'lasts-{i + 1}', wood if i == 5 else turn(plastic, [2, -3, 1, 4, -2, 0, -4, 2][i]), .095) # seven plastic, one wooden
save('lasts', wood, .095)
f = OUT + 'art.json'; j = {k: v for k, v in json.load(open(f)).items() if not k.startswith('cut/') or v.get('keep')}; j.update({k: v for k, v in ent.items() if k not in j})
open(f, 'w').write('{\n' + ',\n'.join(' ' + json.dumps(k) + ': ' + json.dumps(v) for k, v in j.items()) + '\n}\n'); print(len(ent), 'cuttings')
