@AGENTS.md

## Projet

Landing page one-page (Next.js 16, React 19, Bun, CSS Modules). Voir README.md pour la structure.

- Utiliser `bun` pour toutes les commandes (`bun dev`, `bun run build`, `bun run lint`).
- Une section = un composant dans `components/` + son `.module.css`. Les utilitaires partagés (`.container`, `.section`, `.btn*`, `.eyebrow`, `.section-head`) sont dans `app/globals.css`.
- La navbar navigue uniquement par ancres : tout nouveau lien doit correspondre à une `<section id>` dans `main` et être ajouté à `NAV_ITEMS` (`lib/navigation.ts`).
- Couleurs : uniquement via les variables CSS de `app/globals.css` (bleu du logo, jaune `--yellow-400`, encre `--ink`).
- Next 16 : `priority` sur `next/image` est déprécié, utiliser `preload` ou `loading="eager"`. Pas de `new Date()` dans un Server Component prérendu (erreur de build).
- Les textes sont du lorem ipsum volontairement.
