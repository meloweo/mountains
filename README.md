# Les 2 Alpes — carte des sommets

Carte interactive des 2 Alpes : survol en 3D à l'ouverture, vue 2D/3D, photo aérienne en été ou enneigée en hiver, sommets cliquables avec photo et description Wikipédia, itinéraires, et pictos néon pour les refuges, points d'eau, lacs et cascades.

## Lancer

Les tuiles d'hiver ne se chargent pas depuis le fichier : il faut un petit serveur.

```sh
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000/.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | La carte (MapLibre GL) |
| `alpes-donnees.js` | Sommets (OpenStreetMap) |
| `itineraires.js` | Itinéraires (Camptocamp) |
| `refuges.js` | Refuges et cabanes (Refuges.info) |
| `lieux.js` | Points d'eau, lacs, cascades et grottes (OpenStreetMap) |
| `sentiers.js` | Sentiers (OpenStreetMap), visibles sur le fond IGN |
| `photos-sommets.js`, `photos-sommets/` | Vraies photos des sommets, vérifiées : Wikimedia Commons (liées) et Camptocamp (copiées ici), avec auteur et licence |
| `tuiles-hiver/` | Tuiles d'hiver : la station en détail (zooms 14-15), la région autour (zooms 10-13), les Alpes jusqu'à ~150 km pour l'horizon (zooms 8-10) |
| `relief-corrige/` | Tuiles de relief corrigées (faux pics de Mapterhorn) |
| `maquette-*.html`, `sommets.js` | Anciennes maquettes |

## Outils

```sh
pip install -r requirements.txt

# Tuiles d'hiver d'une zone (bornes de tuiles incluses), puis niveaux réduits jusqu’au zoom 8
python3 fabriquer-hiver.py tuiles-hiver 15 16921 11766 16963 11808   # la station
python3 fabriquer-hiver.py tuiles-hiver 13 4220 2932 4251 2961       # la région autour
python3 fabriquer-hiver.py tuiles-hiver 10 523 360 535 376           # les Alpes au loin, pour l’horizon

# Corriger un faux pic du relief autour d'un point (lon,lat)
python3 corriger-relief.py 6.106,44.930
```

## Sources

Photos et carte © IGN · relief © Mapterhorn · sommets, forêts et sentiers © contributeurs OpenStreetMap (ODbL) · itinéraires © Camptocamp (CC BY-SA 3.0) · refuges © Refuges.info (CC BY-SA 2.0) · textes et photos des sommets © Wikipédia / Wikimedia Commons.
