# Portfolio — Alexis Tirant

Portfolio personnel (FR/EN, thème clair/sombre) : parcours, compétences et projets de jeux vidéo et de développement web.

**Stack** : Next.js 16 (export statique), React 19, Tailwind CSS 4, Framer Motion.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:3000/Portfolio
npm run lint
npm run build    # génère le dossier out/
```

## Structure

- `src/app` : layout, thème (variables CSS dans `globals.css`) et page unique
- `src/components` : hero, nav, projets en panneaux, compétences en onglets, contact…
- `src/data` : textes FR/EN (`translations.ts`) et compétences
- `public/assets` : images, vidéos et CV

## Déploiement

Le site est publié sur GitHub Pages via `.github/workflows/deploy.yml` (`basePath: /Portfolio`).
