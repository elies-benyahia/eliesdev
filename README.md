# Elies.dev — Sites web pour commerces d'Île-de-France

Site statique (HTML, CSS, JavaScript), sans étape de build.

## Mettre en ligne sur Vercel (gratuit)

1. Le code est sur GitHub : https://github.com/elies-benyahia/eliesdev
2. Sur https://vercel.com → **Add New… → Project** → importer le dépôt.
3. Framework Preset : **Other**. Build Command : vide. Output Directory : `.` (racine).
4. **Deploy**.
5. Dans *Settings → Domains*, ajouter `eliesdev.fr` (et `www.eliesdev.fr`), puis créer chez le
   registraire du domaine les enregistrements DNS indiqués par Vercel.

L'adresse du site (`https://eliesdev.fr`) est utilisée dans `index.html` (canonical, Open Graph), `sitemap.xml` et `robots.txt`.

## Structure

- `index.html` : le site (une seule page, styles et scripts intégrés)
- `img/` : photos et aperçus des sites de démonstration (WebP)
- `og.jpg` : image d'aperçu pour les réseaux sociaux
- `404.html` : page d'erreur
- `favicon.*`, `apple-touch-icon.png`, `icon-512.png`, `site.webmanifest` : icônes
- `sitemap.xml`, `robots.txt`, `vercel.json` : référencement et configuration Vercel
- `_archive/` : anciens fichiers (non versionnés, non déployés)
