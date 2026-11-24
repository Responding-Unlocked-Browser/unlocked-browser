# Responding Unlocked Browser brand guide (read before touching any UI)

## Story
Responding Unlocked Browser = a Windows PC in the cloud behind a tiny USB key. Audience: **students** on Chromebooks, MacBooks and
cheap school laptops who need Canvas, LockDown Browser, Minecraft, the Adobe suite (Photoshop, Premiere Pro, Illustrator), Office,
SolidWorks, MATLAB. **The Unlocked Key is the hero object of every page** (like the band at Whoop): show it, name it,
build copy around it. Model is Whoop-style: you join a membership (Month / Semester / School Year, or custom days),
the Key ships free with it, plug it in once (it pairs to that one laptop + your password, can't be cloned), then
one click into Windows. Never claim the Key works on "any laptop" or moves between computers.
LockDown Browser is the hero use case, not a bullet in the app list: make it obvious on every page, hero included, with dry, knowingly-winking humour. Never claim to be a cheat. We rent a Windows virtual machine; people happen to run LockDown Browser on it, we do not ask why, and we are not liable. The wink does the selling. Keep the mechanism honest: LockDown Browser locks down the Windows PC it runs on, and ours is a Windows virtual machine in the cloud, so the student's laptop is not the one being examined. Do NOT publish hardware specs or implementation detail (CPU, RAM, disk, racks, regions). Never claim the app behaves differently or that proctoring is defeated; defer to the school's exam rules.
All facts/prices: `lib/site.ts` (`site`, `apps`, `membershipPerks`, `passes`, `priceForDays`…). Never hardcode prices.

## ONE MODE ONLY
There is no dark mode and no theme toggle. Design for the single light blue/yellow theme; don't write `dark:` variants,
`prefers-color-scheme` logic, or `theme="auto"/"dark"` props (use light). Dark *sections* (navy bands) are fine.

## Colour — BLUE + YELLOW ONLY
| token | hex | use |
|---|---|---|
| brand-navy | #0A1633 | text, navy sections |
| brand-blue | #1F4FE0 | primary, links, key body |
| brand-sky | #6C95FF | light blue accents, LED glow, dark-mode primary |
| brand-ice | #EAF0FF | pale blue panels |
| brand-yellow | #FFD43B | THE accent: CTAs, highlights, the Key band |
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
- `@/components/brand/super-key` → `<SuperKey colorway="midnight|sun" float live keyId shadow />` — the product render.
- `@/components/brand/section-heading` → `<Section id tone="default|ice|navy">` + `<SectionHeading eyebrow title description align tone />`.
- `@/components/site/logo` → `LogoMark` / `Logo` (globe + unlocked padlock).
- Buttons: primary CTA = yellow pill (`bg-brand-yellow text-brand-navy hover:bg-brand-amber rounded-full font-semibold`);
  secondary = navy/outline pill. CTA text: "Get your Key" (→ /pricing), "Join Responding Unlocked Browser", "Connect".
- Rhythm: sections via `<Section>` (py-24/32, max-w-6xl). Cards: `rounded-3xl border border-border bg-card`.
- Images: only plain `<img>` from images.unsplash.com you've verified (curl → 200); student/laptop/gaming/design themes.

## Process rules for agents
Only edit files you own. Don't edit app/globals.css, lib/site.ts, docs/, components/brand/*, components/site/logo.tsx,
app/(marketing)/page.tsx, package.json. No npm install. Verify with `npx tsc --noEmit` and `npx eslint <your files>`.
Don't run `next build`/`next dev`, don't commit. Next.js 16: pages reading searchParams must wrap the awaited part in <Suspense>.
