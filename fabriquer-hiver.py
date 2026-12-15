"""Fabrique les tuiles « hiver » des 2 Alpes à partir de la photo aérienne IGN (été) + relief Mapterhorn + forêts OSM.
Neige posée là où elle tient vraiment : selon l'altitude, pas sur les parois raides, givre léger sur les forêts.
Usage : fabriquer-hiver.py <dossier_sortie> <z> <x0> <y0> <x1> <y1> [forets.js]   (bornes de tuiles incluses ; forêts par défaut : alpes-forets.js)"""
import io, json, math, os, sys, time, urllib.request
import numpy as np
from PIL import Image, ImageDraw

CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cache-hiver')
os.makedirs(CACHE, exist_ok=True)
UA = {'User-Agent': 'maquette-carte/1.0'}

def telecharger(url, fichier):
    if not os.path.exists(fichier):
        for essai in range(4):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                    data = r.read()
                break
            except Exception:
                if essai == 3: raise
                time.sleep(1 + essai * 2)
        tmp = f'{fichier}.{os.getpid()}.{id(data)}'   # écrire à part puis renommer : deux fils ne s'écrasent jamais
        open(tmp, 'wb').write(data); os.replace(tmp, fichier)
    return Image.open(fichier)

def photo(z, x, y):
    url = ('https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS'
           f'&STYLE=normal&TILEMATRIXSET=PM&FORMAT=image/jpeg&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}')
    return np.asarray(telecharger(url, f'{CACHE}/o{z}_{x}_{y}.jpg').convert('RGB'), dtype=np.float32) / 255

def altitude(z, x, y):
    """Relief à la même résolution que la photo : la tuile Mapterhorn de 512 px au niveau z-1 couvre 2×2 tuiles de 256 px."""
    zp, xp, yp = z - 1, x // 2, y // 2
    im = telecharger(f'https://tiles.mapterhorn.com/{zp}/{xp}/{yp}.webp', f'{CACHE}/t{zp}_{xp}_{yp}.webp').convert('RGB')
    a = np.asarray(im, dtype=np.float32)
    e = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return e, (x % 2) * 256, (y % 2) * 256

def lisse(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def flou(a, r):
    for ax in (0, 1):
        c = np.cumsum(np.pad(a, [(r + 1, r) if i == ax else (0, 0) for i in (0, 1)], mode='edge'), axis=ax)
        a = (np.take(c, range(2 * r + 1, c.shape[ax]), axis=ax) - np.take(c, range(0, c.shape[ax] - 2 * r - 1), axis=ax)) / (2 * r + 1)
    return a

FORETS = json.loads(open(sys.argv[7] if len(sys.argv) > 7 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'alpes-forets.js')).read().split('=', 1)[1].rstrip().rstrip(';'))['features']
BOITES = [(min(p[0] for p in f['geometry']['coordinates'][0]), min(p[1] for p in f['geometry']['coordinates'][0]),
           max(p[0] for p in f['geometry']['coordinates'][0]), max(p[1] for p in f['geometry']['coordinates'][0])) for f in FORETS]
ZONE_FORETS = (min(b[0] for b in BOITES), min(b[1] for b in BOITES), max(b[2] for b in BOITES), max(b[3] for b in BOITES))

def lonlat(z, x, y):
    n = 2 ** z
    return x / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / n))))

def foret(z, x, y):
    w, n = lonlat(z, x, y); e, s = lonlat(z, x + 1, y + 1)
    m = Image.new('L', (256, 256), 0); d = ImageDraw.Draw(m)
    def px(lon, lat):
        k = 2 ** z
        return ((lon + 180) / 360 * k - x) * 256, ((1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * k - y) * 256
    for f, (a, b, c, dd) in zip(FORETS, BOITES):
        if c < w or a > e or dd < s or b > n: continue
        anneaux = f['geometry']['coordinates']
        d.polygon([px(*p) for p in anneaux[0]], fill=255)
        for h in anneaux[1:]: d.polygon([px(*p) for p in h], fill=0)
    return np.asarray(m, dtype=np.float32) / 255

# Aux petits zooms, un pixel de relief couvre 100 m ou plus : les pentes paraissent plus douces et les versants entiers
# passent à l'ombre. On compense pour que ces tuiles ressemblent aux tuiles détaillées réduites (pas de limite visible).
GROSSIER = {'zmax': 11, 'pente': (28, 44), 'contraste': 0.45, 'clair': 0.0}

def tuile(z, x, y):
    g = z <= GROSSIER['zmax']
    rgb = photo(z, x, y)
    e512, ox, oy = altitude(z, x, y)
    lat = lonlat(z, x, y + 0.5)[1]
    pas = 40075016.686 * math.cos(math.radians(lat)) / 2 ** z / 256       # mètres par pixel
    e = flou(e512, 2)
    gy, gx = np.gradient(e, pas)
    gx, gy = gx[oy:oy + 256, ox:ox + 256], gy[oy:oy + 256, ox:ox + 256]
    e = e[oy:oy + 256, ox:ox + 256]
    pente = np.degrees(np.arctan(np.hypot(gx, gy)))
    # Soleil d'hiver bas venant du sud-sud-est
    az, ha = math.radians(155), math.radians(28)
    nx, ny, nz = -gx, gy, np.ones_like(gx)
    norme = np.sqrt(nx ** 2 + ny ** 2 + nz ** 2)
    soleil = np.clip((nx * math.sin(az) * math.cos(ha) + ny * math.cos(az) * math.cos(ha) + nz * math.sin(ha)) / norme, 0, 1)
    lum = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    # Forêt = zone forestière OSM ET pixels sombres sur la photo (les polygones OSM débordent souvent sur les prairies)
    sombre = 1 - lisse(0.2, 0.36, flou(lum, 2))
    bois = flou(foret(z, x, y), 2) * sombre
    # Hors de la zone couverte par les forêts OSM : on reconnaît les forêts sur la photo (sombre et verte)
    w, n = lonlat(z, x, y); e_, s_ = lonlat(z, x + 1, y + 1)
    if w < ZONE_FORETS[0] or s_ < ZONE_FORETS[1] or e_ > ZONE_FORETS[2] or n > ZONE_FORETS[3]:
        vert = lisse(0.0, 0.04, flou(rgb[..., 1] - (rgb[..., 0] + rgb[..., 2]) / 2, 2))
        bois = np.maximum(bois, sombre * vert)
    # Où la neige tient : plus on monte, plus il y en a ; rien sur les parois raides ; un peu sur les sapins
    neige = lisse(950, 1500, e) * (1 - lisse(*(GROSSIER['pente'] if g else (36, 52)), pente))
    neige *= 1 - 0.72 * bois
    neige = np.clip(neige * (0.85 + 0.3 * lisse(0.25, 0.6, lum)), 0, 1)   # les zones claires (prairies, pistes) blanchissent plus vite
    # Couleur de la neige : blanche au soleil, gris froid léger à l'ombre, avec un peu du détail de la photo
    eclair = np.clip(soleil * 1.35, 0, 1)
    if g: eclair = np.clip(eclair.mean() + (eclair - eclair.mean()) * GROSSIER['contraste'] + GROSSIER['clair'], 0, 1)
    eclair = eclair[..., None]
    ombre_c, soleil_c = np.array([0.72, 0.76, 0.82], np.float32), np.array([0.995, 0.995, 1.0], np.float32)
    blanc = ombre_c + (soleil_c - ombre_c) * eclair
    blanc *= (0.93 + 0.07 * np.clip(lum / max(lum.mean(), 1e-3), 0, 1.6))[..., None]
    # Ce qui reste visible (roche, forêt, village) : couleurs d'hiver, moins saturées et un peu plus froides
    gris = lum[..., None]
    terre = gris + (rgb - gris) * 0.55
    terre = terre * np.array([0.92, 0.95, 1.0], np.float32) * (0.86 + 0.14 * eclair)
    sortie = terre + (blanc - terre) * neige[..., None]
    return Image.fromarray((np.clip(sortie, 0, 1) * 255).astype(np.uint8))

def pyramide(sortie, z):
    """Niveau z-1 obtenu en réduisant 4 tuiles du niveau z."""
    for xd in os.listdir(f'{sortie}/{z}'):
        for yf in os.listdir(f'{sortie}/{z}/{xd}'):
            x, y = int(xd), int(yf[:-4]); f = f'{sortie}/{z - 1}/{x // 2}/{y // 2}.jpg'
            if os.path.exists(f): continue
            m = Image.new('RGB', (512, 512), (242, 244, 247))
            for dx in (0, 1):
                for dy in (0, 1):
                    g = f'{sortie}/{z}/{x // 2 * 2 + dx}/{y // 2 * 2 + dy}.jpg'
                    if os.path.exists(g): m.paste(Image.open(g), (dx * 256, dy * 256))
            os.makedirs(os.path.dirname(f), exist_ok=True)
            m.resize((256, 256), Image.LANCZOS).save(f, quality=84)

if __name__ == '__main__':
    from concurrent.futures import ThreadPoolExecutor
    sortie, z, x0, y0, x1, y1 = sys.argv[1], *map(int, sys.argv[2:7])
    def faire(xy):
        x, y = xy; f = f'{sortie}/{z}/{x}/{y}.jpg'
        if os.path.exists(f): return 0
        os.makedirs(os.path.dirname(f), exist_ok=True)
        tuile(z, x, y).save(f, quality=84)
        return 1
    with ThreadPoolExecutor(20) as ex:
        n = sum(ex.map(faire, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]))
    print('tuiles faites :', n)
    for zz in range(z, 8, -1): pyramide(sortie, zz)
    print('niveaux réduits jusqu’à 8')
