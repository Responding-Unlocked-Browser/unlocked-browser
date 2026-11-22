@AGENTS.md

## Projet

Site SuperVM (Next.js 16, React 19, Tailwind v4, Clerk, PostHog). Voir README.md pour la structure et `docs/brand.md` pour les couleurs, la typo et les règles de copy.

- Commandes : `npm run dev`, `npm run lint`, `npx tsc --noEmit`.
- La home tient en quatre blocs, dans cet ordre, dans `app/(marketing)/page.tsx` : hero, apps, how it works, puis FAQ et prix. Une section = un composant dans `components/sections/`.
- Textes partagés, prix, FAQ et listes d'apps : uniquement dans `lib/site.ts`, jamais en dur dans les composants.
- Tous les boutons « Get your Key » pointent vers `/#pricing`.
- Sans clés Clerk, `next dev` répond en erreur 500 : remplir `.env.local` à partir de `.env.example`.
- La dernière ligne de `appGroups` (`lib/site.ts`) est un lorem ipsum volontaire, laissé à l'équipe.
