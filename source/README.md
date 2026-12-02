# Source du site deepfortgames.com

Ce dossier est **la seule source** du site. Les pages HTML à la racine du dépôt sont générées : ne pas les modifier à la main.

```
node source/build.mjs     # Node 18+, aucune dépendance
```

- `config.json` : société, e-mail, clé Web3Forms, liens des stores, AdMob. Les valeurs entre crochets ne s'affichent pas.
- `build.mjs` : styles et pages. La liste `GAMES` en haut du fichier décrit les jeux (un jeu = une entrée, `statut: 'bientot'` pour l'annoncer sans page).
- `textes/` : textes en 16 langues (politique de confidentialité et FAQ de chaque jeu, interface de l'aide).
- Images et polices : `assets/` (fichiers fixes). Captures d'un jeu : `assets/<préfixe>-fr_*.jpg` et `-en_*.jpg`.

Adresses à garder (utilisées par les jeux et les stores) : `/support/?jeu=…&v=…&p=…&id=…&lang=…`, `/yummy-trip/confidentialite/`, `/yummy-trip/support/` (redirection), `/app-ads.txt`.
