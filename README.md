# Suivi Muscu 💪

App de suivi muscu : séances, programmes, XP et niveaux, rangs, nutrition et classements entre potes.

- `index.html` : l'app (cœur commun à tous les thèmes)
- `themes/` : code propre à chaque thème spécial, chargé seulement quand il est actif — `raph.css` + `raphael.js` (Raphaël : pages repensées), `cyber.css` + `johnny.js` (Cyberpunk), `tsuna.css` + `tsuna.js` (Tsuna)
- `config.js` : URL et clé publique Supabase
- `supabase.sql` : création de la base (à lancer une fois dans Supabase › SQL Editor)
- `sw.js` + `manifest.webmanifest` + icônes : app installable sur l'écran d'accueil
- `.github/workflows/backup.yml` : sauvegarde automatique chaque lundi dans `backups/` (garde les 8 dernières)

**Mettre à jour l'app** : remplacer `index.html` (et les fichiers de `themes/` modifiés), c'est tout. Les données sont dans Supabase et ne bougent pas.
