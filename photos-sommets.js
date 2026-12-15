// Une vraie photo par sommet, vérifiée à l'œil : Wikimedia Commons (liée) ou Camptocamp (copie dans photos-sommets/, avec auteur et licence).
// Sans photo libre identifiable : Cairn, La Tour Rouge, Pic du Diable, Brèche du Grand Creux, Le Peigne, Soratet, Aiguilles Rouges de la Toura, Tête de Ferrand, Grande Sûre, La Sure, Sommet du Soreiller, Petite Aiguille, Signal de Villard, Les Perrons, La Tallias, Le Moutet
const PHOTOS = {
"Pic de la Grave": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Pic_de_la_Grave_%40_Col_de_Puy_Sali%C3%A9.jpg/960px-Pic_de_la_Grave_%40_Col_de_Puy_Sali%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Pic_de_la_Grave_@_Col_de_Puy_Sali%C3%A9.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pointe Madeleine": {
"url": "photos-sommets/pointe-madeleine.jpg",
"lien": "https://www.camptocamp.org/images/297938",
"credit": "Photo · oma · Camptocamp · CC BY-NC-ND 3.0"
},
"Pointe Dosia": {
"url": "photos-sommets/pointe-dosia.jpg",
"lien": "https://www.camptocamp.org/images/31611",
"credit": "Photo · Henry Bizot · Camptocamp · CC BY-NC-ND 3.0"
},
"Aiguille du Plat de la Selle": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Aiguille_du_Plat_de_la_Selle1.JPG/960px-Aiguille_du_Plat_de_la_Selle1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Aiguille_du_Plat_de_la_Selle1.JPG",
"credit": "Photo · בידל הפייטן · CC BY-SA 4.0"
},
"Pointe Thorant": {
"url": "photos-sommets/pointe-thorant.jpg",
"lien": "https://www.camptocamp.org/images/673879",
"credit": "Photo · Frédéric Bunoz · Camptocamp · CC BY-SA 3.0"
},
"Dôme de la Lauze": {
"url": "photos-sommets/dome-de-la-lauze.jpg",
"lien": "https://www.camptocamp.org/images/172847",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Pointe Marie-Louise": {
"url": "photos-sommets/pointe-marie-louise.jpg",
"lien": "https://www.camptocamp.org/images/1435768",
"credit": "Photo · Bruno Mazier · Camptocamp · CC BY-NC-ND 3.0"
},
"Grande Roche de la Muzelle": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Roche-de-la-muzelle-ete-1.jpg/960px-Roche-de-la-muzelle-ete-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Roche-de-la-muzelle-ete-1.jpg",
"credit": "Photo · Remontees · CC BY-SA 4.0"
},
"Dôme de Puy Salié": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/D%C3%B4me_de_Puy_Sali%C3%A9_%40_Cr%C3%AAte_de_Puy_Sali%C3%A9.jpg/960px-D%C3%B4me_de_Puy_Sali%C3%A9_%40_Cr%C3%AAte_de_Puy_Sali%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:D%C3%B4me_de_Puy_Sali%C3%A9_@_Cr%C3%AAte_de_Puy_Sali%C3%A9.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Aiguille Orientale du Soreiller": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Aiguille_Orientale_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg/960px-Aiguille_Orientale_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Aiguille_Orientale_du_Soreiller_@_Br%C3%A8che_de_la_Mura.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Tête de Lauranoure": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/T%C3%AAte_de_Lauranour.jpg/960px-T%C3%AAte_de_Lauranour.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_de_Lauranour.jpg",
"credit": "Photo · MClerc · CC BY-SA 4.0"
},
"Aiguille Centrale du Soreiller": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Aiguille_Centrale_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg/960px-Aiguille_Centrale_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Aiguille_Centrale_du_Soreiller_@_Br%C3%A8che_de_la_Mura.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pointe d'Amont": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Pointe_d%27Amont_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg/960px-Pointe_d%27Amont_du_Soreiller_%40_Br%C3%A8che_de_la_Mura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Pointe_d%27Amont_du_Soreiller_@_Br%C3%A8che_de_la_Mura.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pointes de Burlan": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Pointes_de_Burlan_%40_Br%C3%A8che_de_la_Mura.jpg/960px-Pointes_de_Burlan_%40_Br%C3%A8che_de_la_Mura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Pointes_de_Burlan_@_Br%C3%A8che_de_la_Mura.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Le Jandri": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Jandri_%40_Col_du_Jandri_01.jpg/960px-Jandri_%40_Col_du_Jandri_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Jandri_@_Col_du_Jandri_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Le Grand Roux": {
"url": "photos-sommets/le-grand-roux.jpg",
"lien": "https://www.camptocamp.org/images/807618",
"credit": "Photo · tetedansleguidon · Camptocamp · CC BY-NC-ND 3.0"
},
"Pointe Marguerite": {
"url": "photos-sommets/pointe-marguerite.jpg",
"lien": "https://www.camptocamp.org/images/747868",
"credit": "Photo · Thierry Clavel · Camptocamp · CC BY-SA 3.0"
},
"Tête du Salude": {
"url": "photos-sommets/tete-du-salude.jpg",
"lien": "https://www.camptocamp.org/images/1302461",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Aiguille Occidentale du Soreiller": {
"url": "photos-sommets/aiguille-occidentale-du-soreiller.jpg",
"lien": "https://www.camptocamp.org/images/421172",
"credit": "Photo · Frédéric Bunoz · Camptocamp · CC BY-SA 3.0"
},
"Pic du Clapier du Peyron": {
"url": "photos-sommets/pic-du-clapier-du-peyron.jpg",
"lien": "https://www.camptocamp.org/images/387340",
"credit": "Photo · Nick l'Ermite · Camptocamp · CC BY-SA 3.0"
},
"Tête du Graou": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/T%C3%AAte_du_Graou_%40_Br%C3%A8che_de_la_Mura.jpg/960px-T%C3%AAte_du_Graou_%40_Br%C3%A8che_de_la_Mura.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_du_Graou_@_Br%C3%A8che_de_la_Mura.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Tour Rouge de l'Aiguille Orientale": {
"url": "photos-sommets/tour-rouge-de-l-aiguille-orientale.jpg",
"lien": "https://www.camptocamp.org/images/458236",
"credit": "Photo · Frédéric Bunoz · Camptocamp · CC BY-SA 3.0"
},
"Aiguille Dibona": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Aiguille_Dibona.jpg/960px-Aiguille_Dibona.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Aiguille_Dibona.jpg",
"credit": "Photo · RémiB · CC BY-SA 2.0 fr"
},
"Tête de la Marsare": {
"url": "photos-sommets/tete-de-la-marsare.jpg",
"lien": "https://www.camptocamp.org/images/22998",
"credit": "Photo · Nick l'Ermite · Camptocamp · CC BY-SA 3.0"
},
"Clochetons Gunneng": {
"url": "photos-sommets/clochetons-gunneng.jpg",
"lien": "https://www.camptocamp.org/images/297676",
"credit": "Photo · oma · Camptocamp · CC BY-NC-ND 3.0"
},
"Tête du Lac Noir": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/T%C3%AAte_du_Lac_Noir_%40_Mais.jpg/960px-T%C3%AAte_du_Lac_Noir_%40_Mais.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_du_Lac_Noir_@_Mais.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Roche Mantel": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Roche_Mantel_%40_Mais_01.jpg/960px-Roche_Mantel_%40_Mais_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Roche_Mantel_@_Mais_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pointe de Malhaubert": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Pointe_de_Malhaubert_%40_L%27Alpe_de_Venosc_01.jpg/960px-Pointe_de_Malhaubert_%40_L%27Alpe_de_Venosc_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Pointe_de_Malhaubert_@_L%27Alpe_de_Venosc_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Le Petit Roux": {
"url": "photos-sommets/le-petit-roux.jpg",
"lien": "https://www.camptocamp.org/images/807619",
"credit": "Photo · tetedansleguidon · Camptocamp · CC BY-NC-ND 3.0"
},
"Le Rochail": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Rochail_-_Lauvitel.JPG/960px-Rochail_-_Lauvitel.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Rochail_-_Lauvitel.JPG",
"credit": "Photo · Gemini1980 · CC BY-SA 3.0"
},
"Tête de la Muraillette": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/T%C3%AAte_de_la_Muraillette_%40_Alpe_de_Venosc.jpg/960px-T%C3%AAte_de_la_Muraillette_%40_Alpe_de_Venosc.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_de_la_Muraillette_@_Alpe_de_Venosc.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pointe de Confolens": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Pointe_de_Confolens_%40_L%27Alpe_de_Venosc_01.jpg/960px-Pointe_de_Confolens_%40_L%27Alpe_de_Venosc_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Pointe_de_Confolens_@_L%27Alpe_de_Venosc_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Tête de la Toura": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/T%C3%AAte_de_la_Toura_%40_Serre_Palas.jpg/960px-T%C3%AAte_de_la_Toura_%40_Serre_Palas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_de_la_Toura_@_Serre_Palas.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"L'Héritière": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/L%27H%C3%A9riti%C3%A8re_%40_L%27Alpe_de_Venosc_01.jpg/960px-L%27H%C3%A9riti%C3%A8re_%40_L%27Alpe_de_Venosc_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:L%27H%C3%A9riti%C3%A8re_@_L%27Alpe_de_Venosc_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Signal du Lauvitel": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Signal_du_Lauvitel.jpg/960px-Signal_du_Lauvitel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Signal_du_Lauvitel.jpg",
"credit": "Photo · Nouill · CC BY-SA 4.0"
},
"Le Pierroux": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Glacier_du_Pierroux_%40_Lacs_du_Jandri_02.jpg/960px-Glacier_du_Pierroux_%40_Lacs_du_Jandri_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Glacier_du_Pierroux_@_Lacs_du_Jandri_02.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pic du Col d'Ornon": {
"url": "photos-sommets/pic-du-col-d-ornon.jpg",
"lien": "https://www.camptocamp.org/images/514259",
"credit": "Photo · Loïc Perrin · Camptocamp · CC BY-SA 3.0"
},
"Rocher de la Selle": {
"url": "photos-sommets/rocher-de-la-selle.jpg",
"lien": "https://www.camptocamp.org/images/1329157",
"credit": "Photo · Frédéric Bunoz · Camptocamp · CC BY-SA 3.0"
},
"Aiguille de Vénosc": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Aiguille_de_Venosc_3.jpg/960px-Aiguille_de_Venosc_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Aiguille_de_Venosc_3.jpg",
"credit": "Photo · Nouill · CC BY 4.0"
},
"Tête Moute": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/T%C3%AAte_Moute_%40_Mais.jpg/960px-T%C3%AAte_Moute_%40_Mais.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_Moute_@_Mais.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Le Neyrard": {
"url": "photos-sommets/le-neyrard.jpg",
"lien": "https://www.camptocamp.org/images/404020",
"credit": "Photo · Nick l'Ermite · Camptocamp · CC BY-SA 3.0"
},
"Rocher de la Grande Église": {
"url": "photos-sommets/rocher-de-la-grande-eglise.jpg",
"lien": "https://www.camptocamp.org/images/1330995",
"credit": "Photo · Frédéric Bunoz · Camptocamp · CC BY-SA 3.0"
},
"Grand Renaud": {
"url": "photos-sommets/grand-renaud.jpg",
"lien": "https://www.camptocamp.org/images/202568",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Montagne de Rachas": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Montagne_de_Rachas_%40_Mais.jpg/960px-Montagne_de_Rachas_%40_Mais.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Montagne_de_Rachas_@_Mais.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Aiguille du Midi": {
"url": "photos-sommets/aiguille-du-midi.jpg",
"lien": "https://www.camptocamp.org/images/510867",
"credit": "Photo · Pierre Lainé · Camptocamp · CC BY-SA 3.0"
},
"La Belle Etoile": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Belle_%C3%89toile_%40_Lac_du_Sautet.jpg/960px-Belle_%C3%89toile_%40_Lac_du_Sautet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Belle_%C3%89toile_@_Lac_du_Sautet.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Cime du Pied de Barry": {
"url": "photos-sommets/cime-du-pied-de-barry.jpg",
"lien": "https://www.camptocamp.org/images/1297083",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Petit Renaud": {
"url": "photos-sommets/petit-renaud.jpg",
"lien": "https://www.camptocamp.org/images/146975",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Roche Ruinée": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Roche_Ruin%C3%A9e_poussi%C3%A8re_du_Sahara_%40_Alpe_de_Venosc.jpg/960px-Roche_Ruin%C3%A9e_poussi%C3%A8re_du_Sahara_%40_Alpe_de_Venosc.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Roche_Ruin%C3%A9e_poussi%C3%A8re_du_Sahara_@_Alpe_de_Venosc.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Les Pales": {
"url": "photos-sommets/les-pales.jpg",
"lien": "https://www.camptocamp.org/images/318937",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Tête des Filons": {
"url": "photos-sommets/tete-des-filons.jpg",
"lien": "https://www.camptocamp.org/images/320319",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"La Croix de Cassini": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Croix_de_Cassini_%40_Gorges_de_la_Sarenne_02.jpg/960px-Croix_de_Cassini_%40_Gorges_de_la_Sarenne_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Croix_de_Cassini_@_Gorges_de_la_Sarenne_02.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Pied Moutet": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Le_sommet_de_Pied_Moutet_vu_depuis_Villard-Notre-Dame.jpg/960px-Le_sommet_de_Pied_Moutet_vu_depuis_Villard-Notre-Dame.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Le_sommet_de_Pied_Moutet_vu_depuis_Villard-Notre-Dame.jpg",
"credit": "Photo · Remontees · CC BY-SA 4.0"
},
"La Coche": {
"url": "photos-sommets/la-coche.jpg",
"lien": "https://www.camptocamp.org/images/1878146",
"credit": "Photo · Cédric Colomban · Camptocamp · CC BY-SA 3.0"
},
"Tête du Serre": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/T%C3%AAte_du_Serre_%40_Gorges_de_la_Sarenne.jpg/960px-T%C3%AAte_du_Serre_%40_Gorges_de_la_Sarenne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:T%C3%AAte_du_Serre_@_Gorges_de_la_Sarenne.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Grande Aiguille": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Grande_Aiguille_%40_Fioc.jpg/960px-Grande_Aiguille_%40_Fioc.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Grande_Aiguille_@_Fioc.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Signal de l'Homme": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Signal_de_l%27Homme_%40_Le_Poutat.jpg/960px-Signal_de_l%27Homme_%40_Le_Poutat.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Signal_de_l%27Homme_@_Le_Poutat.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Grandes Buffes": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Grandes_Buffes_%40_Gorges_de_la_Sarenne.jpg/960px-Grandes_Buffes_%40_Gorges_de_la_Sarenne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Grandes_Buffes_@_Gorges_de_la_Sarenne.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Le Mais": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Mais_%40_Alpe_de_Venosc_01.jpg/960px-Mais_%40_Alpe_de_Venosc_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Mais_@_Alpe_de_Venosc_01.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Crête du Fioc": {
"url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Fioc_%40_Alpe_de_Venosc.jpg/960px-Fioc_%40_Alpe_de_Venosc.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
"lien": "https://commons.wikimedia.org/wiki/File:Fioc_@_Alpe_de_Venosc.jpg",
"credit": "Photo · Rémih · CC BY-SA 4.0"
},
"Tête de Louis XVI": {
"url": "photos-sommets/tete-de-louis-xvi.jpg",
"lien": "https://www.camptocamp.org/images/1880579",
"credit": "Photo · Thierry Clavel · Camptocamp · CC BY-NC-ND 3.0"
},
"Prégentil": {
"url": "photos-sommets/pregentil.jpg",
"lien": "https://www.camptocamp.org/images/1056407",
"credit": "Photo · Pierre Lainé · Camptocamp · CC BY-SA 3.0"
},
"Le Péron": {
"url": "photos-sommets/le-peron.jpg",
"lien": "https://www.camptocamp.org/images/573621",
"credit": "Photo · Thomas C · Camptocamp · CC BY-NC-ND 3.0"
}
};
