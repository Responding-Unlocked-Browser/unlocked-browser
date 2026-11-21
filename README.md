# Unlocked Browser — site vitrine

Landing page d'une seule page pour présenter et vendre la solution Unlocked Browser. Les textes sont des placeholders (lorem ipsum) à remplacer.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, rendu statique)
- React 19, TypeScript
- [Bun](https://bun.sh) comme gestionnaire de paquets et lanceur de scripts
- CSS Modules (pas de framework CSS), icônes [lucide-react](https://lucide.dev)
- Police Plus Jakarta Sans via `next/font`

## Démarrer

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # build de production
bun run start    # sert le build
bun run lint
```

## Structure

```
app/
  layout.tsx        # police, métadonnées, <html data-scroll-behavior="smooth">
  page.tsx          # assemble les sections
  globals.css       # tokens de couleur, reset, utilitaires (.container, .btn, .eyebrow…)
  icon.png          # favicon généré depuis le logo
  apple-icon.png
components/         # une section = un composant + son .module.css
  Navbar.tsx        # client : fond transparent puis solide au scroll, lien actif, menu mobile
  Hero.tsx
  Solution.tsx
  Features.tsx
  Steps.tsx
  Pricing.tsx
  Faq.tsx
  Contact.tsx       # client : formulaire maquette (aucun envoi réel)
  Footer.tsx
lib/navigation.ts   # liens de la navbar et nom de la marque
public/logo.png     # logo recadré (512×512)
```

## Navigation

La navbar ne change pas de page : chaque lien pointe vers une ancre (`#solution`, `#fonctionnalites`, `#fonctionnement`, `#tarifs`, `#faq`, `#contact`). Le défilement est fluide (`scroll-behavior: smooth`, désactivé si l'utilisateur préfère réduire les animations) et `scroll-padding-top` compense la hauteur de la navbar fixe. Pour ajouter une section, créer le composant avec un `id`, l'ajouter dans `app/page.tsx` et dans `NAV_ITEMS`.

## Charte

Couleurs tirées du logo, définies dans `app/globals.css` : dégradé bleu (`#00b4fb` → `#0a6cf0` → `#0a3fb8`), jaune `#ffe500`, encre `#0b1630`. Le losange jaune bordé de noir du logo sert de motif récurrent (eyebrows, étapes, décor du hero).

## À faire

- Remplacer le lorem ipsum, les prix et les coordonnées.
- Brancher le formulaire de contact (Server Action ou service externe) : aujourd'hui il affiche seulement un message de confirmation.
