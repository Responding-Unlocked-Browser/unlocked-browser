# Responding Unlocked Browser website (unlocked-browser)

The Responding Unlocked Browser site: a Windows PC in the cloud, rented by the day or the week, reached through the Mac/Windows app. Next.js 16 (App Router), React 19, Tailwind v4, Clerk for accounts, PostHog for analytics.

Payments, orders and passes are handled by the backend API in
[`passkey`](https://github.com/Responding-Unlocked-Browser/passkey). This site only talks to it through `lib/api.ts`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Clerk + NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000 (the API runs on Supabase; see the passkey repo)
```

## Where things are

- `app/(marketing)` home, pricing, checkout
- `app/(auth)` login / signup (Clerk)
- `app/(app)/dashboard` account dashboard (signed-in only)
- `components/sections/ad-story.tsx` the home page scenes
- `lib/site.ts` copy, downloads, FAQ, prices shown on the site (the backend decides the real charge)
- `docs/brand.md` colours, type and copy rules

