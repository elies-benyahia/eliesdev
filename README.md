# Elies.dev — Portfolio DWWM

Site statique (HTML, CSS, JavaScript), sans étape de build.

## Mettre en ligne sur Vercel (gratuit)

1. Créer un dépôt GitHub et y pousser ce dossier.
2. Sur https://vercel.com → **Add New… → Project** → importer le dépôt.
3. Framework Preset : **Other**. Build Command : vide. Output Directory : `.` (racine).
4. **Deploy**.
5. Dans *Settings → Domains*, ajouter `eliesdev.fr` (et `www.eliesdev.fr`), puis créer chez le
   registraire du domaine les enregistrements DNS indiqués par Vercel.

L'adresse du site (`https://eliesdev.fr`) est utilisée dans `index.html`, `projects.html`,
`skills.html` (canonical, Open Graph), `sitemap.xml` et `robots.txt`.

## Structure

- `index.html`, `projects.html`, `skills.html`, `404.html` : pages
- `style.css` : styles partagés
- `i18n.js` : thème, traductions FR/EN, menu mobile, écran de chargement
- `main.js` : effets visuels partagés
- `assets/img/` : images optimisées (WebP)
- `_archive/` : anciens fichiers non utilisés (non déployés)
