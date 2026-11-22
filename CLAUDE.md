@AGENTS.md

## Projet

Site Responding Unlocked Browser (Next.js 16, React 19, Tailwind v4, Clerk, PostHog). Voir README.md pour la structure et `docs/brand.md` pour les couleurs, la typo et les règles de copy.

- Commandes : `npm run dev`, `npm run lint`, `npx tsc --noEmit`.
- La home tient en quatre blocs, dans cet ordre, dans `app/(marketing)/page.tsx` : hero, apps, how it works, puis FAQ et prix. Une section = un composant dans `components/sections/`.
- Textes partagés, prix, FAQ et listes d'apps : uniquement dans `lib/site.ts`, jamais en dur dans les composants.
- Nom : « Responding Unlocked Browser » (complet), « Unlocked Browser » en UI serrée. Le matériel est toujours « the Key » / « your Key ». Ne plus écrire SuperVM.
- Positionnement : un vrai PC **Windows 10** qui s'ouvre dans **une fenêtre sur le bureau**, pas une VM. Le hero et les sections marketing ne parlent ni de VM ni de cloud ; `howItWorksNote` et les terms expliquent le cloud une fois, simplement. Ne jamais énumérer « screenshot » / « switch de fenêtre » : le lecteur doit le déduire de « c'est juste une fenêtre ». Voir `docs/brand.md` § Story et § Copy.
- Le copy est en anglais, ton deadpan (étudiants 18–25 ans, Californie). On nomme LockDown Browser et on laisse entendre le bénéfice, mais la revendication officielle reste « c'est un vrai PC Windows », jamais « bypass » ou « undetected ».
- Tous les boutons « Get your Key » pointent vers `/#pricing`.
- Sans clés Clerk, `next dev` répond en erreur 500 : remplir `.env.local` à partir de `.env.example`.
