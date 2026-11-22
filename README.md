# Responding Unlocked Browser website (unlocked-browser)

The Responding Unlocked Browser site: a real Windows 10 PC in a window on your desktop, unlocked by a USB Key, for students (18–25, California). Next.js 16 (App Router), React 19, Tailwind v4, Clerk for accounts, PostHog for analytics.

Payments, student checks, orders and Keys are handled by the backend API in
[`passkey`](https://github.com/Responding-Unlocked-Browser/passkey). This site only talks to it through `lib/api.ts`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Clerk + NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000 (the API runs on Supabase; see the passkey repo)
```

## Where things are

- `app/(marketing)` home (four blocks: hero, apps, how it works, then FAQ and pricing), pricing, checkout
- `app/(auth)` login / signup (Clerk)
- `app/(app)/dashboard` account dashboard (signed-in only)
- `components/sections/` one file per home block: `hero-section`, `apps-section`, `steps-section`, `faq-section`, `pricing-preview-section`
- `lib/site.ts` the copy deck (English, dry, window-first), apps, FAQ, prices shown on the site (the backend decides the real charge); tone and window/cloud rules in `docs/brand.md` § Copy
- `docs/brand.md` colours, type and copy rules
