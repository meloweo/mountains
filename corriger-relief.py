# Corrige les faux pics des tuiles de relief Mapterhorn (erreurs de données) : on aplanit les pixels
# beaucoup plus hauts que leur entourage, seulement près des points donnés, et on enregistre des tuiles corrigées.
# Usage : corriger-relief.py lon,lat [lon,lat ...]   → relief-corrige/{z}/{x}/{y}.png  et relief-corrige/liste.js
import math, sys, os, io, json, urllib.request
import numpy as np
from PIL import Image
from numpy.lib.stride_tricks import sliding_window_view as sw

def tuile(lon, lat, z):
    n = 2 ** z
    return (lon + 180) / 360 * n, (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n

def f1(e, k, fn, ax):
    p = np.pad(e, [(k, k) if a == ax else (0, 0) for a in (0, 1)], mode='edge')
    return fn(sw(p, 2 * k + 1, axis=ax), axis=-1)

def ouverture(e, k):  # enlève tout relief plus étroit que ~2k pixels
    m = f1(f1(e, k, np.min, 0), k, np.min, 1)
    return f1(f1(m, k, np.max, 0), k, np.max, 1)

points = [tuple(map(float, a.split(','))) for a in sys.argv[1:]]
faites = set(json.load(open('relief-corrige/liste.json'))) if os.path.exists('relief-corrige/liste.json') else set()
for lon, lat in points:
    for z in range(11, 15):
        x, y = tuile(lon, lat, z); tx, ty = int(x), int(y)
        cle = f'{z}/{tx}/{ty}'
        f = f'relief-corrige/{cle}.png'
        src = f if os.path.exists(f) else None
        if src:
            a = np.asarray(Image.open(src).convert('RGB'), dtype=np.float64)
        else:
            req = urllib.request.Request(f'https://tiles.mapterhorn.com/{cle}.webp', headers={'User-Agent': 'maquette-carte/1.0'})
            a = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=60).read())).convert('RGB'), dtype=np.float64)
        e = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
        k = max(2, round(12 * 2 ** (z - 14)))
        o = ouverture(e, k)
        # zone de 300 m autour du point
        r = 300 / (40075016 * math.cos(math.radians(lat)) / 2 ** z / 512)
        yy, xx = np.mgrid[0:512, 0:512]
        pres = (xx - (x - tx) * 512) ** 2 + (yy - (y - ty) * 512) ** 2 < r * r
        faux = pres & (e - o > 100)
        g = max(2, round(4 * 2 ** (z - 14)))   # on élargit la zone fausse de ~15 m pour enlever aussi ses bords
        faux = pres & (f1(f1(faux.astype(float), g, np.max, 0), g, np.max, 1) > 0)
        o = ouverture(e, 2 * k)
        print(cle, 'pixels corrigés', int(faux.sum()), 'max avant', round(e[pres].max()), 'après', round(np.where(faux, o, e)[pres].max()))
        e = np.where(faux, o, e) + 32768
        out = np.stack([e // 256, np.floor(e % 256), np.floor((e * 256) % 256)], -1).astype(np.uint8)
        os.makedirs(os.path.dirname(f), exist_ok=True)
        Image.fromarray(out).save(f)
        faites.add(cle)
json.dump(sorted(faites), open('relief-corrige/liste.json', 'w'))
open('relief-corrige/liste.js', 'w').write('const RELIEF_CORRIGE = new Set(' + json.dumps(sorted(faites)) + ');\n')
