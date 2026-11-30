# Responding Unlocked Browser brand guide (read before touching any UI)

## Story
Responding Unlocked Browser rents **Windows virtual machines in the cloud, by the week** (a single day is also sold).
Audience: **professionals and students** who need to run Windows software for a while from the laptop they already
have (Mac, Chromebook, Linux, Windows): Windows-only business apps, Office, developer tools (Visual Studio, .NET, Python),
the Adobe apps, SolidWorks, MATLAB. Customers install their own software and use their own licences.
Access goes through the **Unlocked Key**, a USB drive: buy weeks, the Key ships (free with a week pass), plug it in once
(it pairs to that one laptop + your password, can't be cloned), then one click into Windows. Never claim the Key moves
between computers.

**Copy rules.** Say plainly what we sell, in a professional, friendly voice. Light humour is fine; winks are not.
- No LockDown Browser, Respondus, exam, proctoring or "academic integrity" references in marketing copy (the Terms keep
  their prohibition on breaking school and exam rules).
- Nothing that suggests getting around a rule or a check: no "we don't ask", "not liable", "alibi", "no witnesses",
  "the app will never know" and the like.
- Do NOT publish hardware specs or implementation detail (CPU, RAM, disk, racks, regions).
All facts/prices: `lib/site.ts` (`site`, `faq`, `apps`, `membershipPerks`, `plans`, `studentPrice`…). Never hardcode prices.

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
  secondary = navy/outline pill. CTA text: "Rent a machine" (→ /pricing), "See prices", "Connect".
- Rhythm: sections via `<Section>` (py-24/32, max-w-6xl). Cards: `rounded-3xl border border-border bg-card`.
- Images: only plain `<img>` from images.unsplash.com you've verified (curl → 200); work/study/laptop/code/design themes.

## Process rules for agents
Only edit files you own. Don't edit app/globals.css, lib/site.ts, docs/, components/brand/*, components/site/logo.tsx,
app/(marketing)/page.tsx, package.json. No npm install. Verify with `npx tsc --noEmit` and `npx eslint <your files>`.
Don't run `next build`/`next dev`, don't commit. Next.js 16: pages reading searchParams must wrap the awaited part in <Suspense>.
