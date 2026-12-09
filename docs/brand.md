# Responding Unlocked Browser brand guide (read before touching any UI)

## Story
Responding Unlocked Browser = a Windows virtual machine in the cloud, rented by the day ($50) or the week ($150).
Audience: anyone on a Mac (or a PC) who needs Windows software: Office, Adobe, SolidWorks, MATLAB, games.
Access: download the app (Mac or Windows), sign in with the account from this site, click Connect.
There is no USB key, no student discount, and no exam or proctoring software anywhere on the site. The name is an
inside joke: never explain or reference it in copy. Plain, confident tone; no winks.
Do NOT publish hardware specs or implementation detail (CPU, RAM, disk, racks, regions).
All facts/prices: `lib/site.ts` (`site`, `downloads`, `faq`, `plans`, `priceFor`…). Never hardcode prices.

## ONE MODE ONLY
There is no dark mode and no theme toggle. Design for the single light blue/yellow theme; don't write `dark:` variants,
`prefers-color-scheme` logic, or `theme="auto"/"dark"` props (use light). Dark *sections* (navy bands) are fine.

## Colour — BLUE + YELLOW ONLY
| token | hex | use |
|---|---|---|
| brand-navy | #0A1633 | text, navy sections |
| brand-blue | #1F4FE0 | primary, links |
| brand-sky | #6C95FF | light blue accents, LED glow, dark-mode primary |
| brand-ice | #EAF0FF | pale blue panels |
| brand-yellow | #FFD43B | THE accent: CTAs, highlights |
| brand-amber | #F2B705 | yellow hover/pressed |
| brand-butter | #FFF5CC | pale yellow panels |
Tailwind classes exist: `bg-brand-navy`, `text-brand-yellow`, etc. Also semantic shadcn tokens (`bg-background`,
`text-muted-foreground`, `border-border`, `bg-primary`) are already blue/yellow. Neutrals: only white + navy tints
(e.g. `#53618A` muted text, `#DCE4FA` borders). **Remove every orange, purple, pink, green, red, teal, cream, grey-brown**
from components (shader uniforms, mesh gradients, sticker art, SVG fills, inline CSS strings) and map them to the
palette. Error red `#E5484D` allowed only for form errors.

## Type
One family: Geist via `var(--font-sans)` (already the body font). Delete component-specific fonts (Onest, DM Sans,
Manrope, Geist CDN @font-face, Inter) — make them `font-family: inherit` / `var(--font-sans)`. Headings: semibold,
tight tracking. Highlight the key word of a headline with `<mark className="marker">word</mark>` (yellow marker).

## Building blocks (use them, don't reinvent)
- `@/components/brand/section-heading` → `<Section id tone="default|ice|navy">` + `<SectionHeading eyebrow title description align tone />`.
- `@/components/site/logo` → `LogoMark` / `Logo` (globe + unlocked padlock).
- Buttons: primary CTA = yellow pill (`bg-brand-yellow text-brand-navy hover:bg-brand-amber rounded-full font-semibold`);
  secondary = navy/outline pill. CTA text: "Get started" / "See pricing" (→ /pricing), "Connect".
- Rhythm: sections via `<Section>` (py-24/32, max-w-6xl). Cards: `rounded-3xl border border-border bg-card`.
- Images: only plain `<img>` from images.unsplash.com you've verified (curl → 200); work/laptop/gaming/design themes.

## Process rules for agents
Only edit files you own. Don't edit app/globals.css, lib/site.ts, docs/, components/brand/*, components/site/logo.tsx,
app/(marketing)/page.tsx, package.json. No npm install. Verify with `npx tsc --noEmit` and `npx eslint <your files>`.
Don't run `next build`/`next dev`, don't commit. Next.js 16: pages reading searchParams must wrap the awaited part in <Suspense>.
