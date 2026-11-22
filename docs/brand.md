# Responding Unlocked Browser brand guide (read before touching any UI)

## Story
Responding Unlocked Browser = **a real Windows 10 PC in a window on your desktop**, behind a tiny USB Key. Audience:
**18–25 year-old students in California** on Linux laptops, MacBooks and cheap school laptops who need Canvas, LockDown
Browser, Minecraft, the Adobe suite (Photoshop, Premiere Pro, Illustrator), Office, SolidWorks, MATLAB. **The Key is the
hero object of every page** (like the band at Whoop): show it, name it, build copy around it. You buy days or weeks
(Day / Week plans), the Key ships free with them, plug it in once (it pairs to that one laptop + your password, can't be
cloned), then one click and the PC opens **in a window**. Never claim the Key works on "any laptop" or moves between
computers. Your days start at pairing, not at checkout.

### Window-first, cloud-later
Most people do not know what a VM is, and the target reader is not technical. Never say "VM" or "virtual machine" in UI
copy. Do not lead with "cloud PC", "remote desktop", "streaming" or "server" either. Lead with the thing they can picture:

> A real Windows 10 PC. In a window. On your desktop.

The window is the product, the promise and the joke. It is not full screen. It is not a takeover. It sits there like any
other app, so **the rest of your desktop is still yours**. Say that once, plainly, and stop. Do not list screenshots,
alt-tab, tab switching or multitasking as features. The reader should work those out from "it's just a window" and feel
clever for doing so. The visual (browser window + Notes window behind it) has to make the same point before they read.

Where the cloud goes:
- Hero, apps, pricing, checkout, dashboard, footer: **window language only**, no VM/cloud/streaming infrastructure talk.
- How it works: one short note after the three steps: "under the hood, your window is a real Windows 10 PC running in
  the cloud. You don't need to know what that means. You just need the window."
- Terms: the only place that spells out "the PC itself runs in the cloud; on your laptop it's one window".

All facts/prices: `lib/site.ts` (`site`, `apps`, `appGroups`, `faq`, `plans`, `membershipPerks`, `howItWorksNote`,
`priceFor`, `studentPrice`…). Never hardcode prices or shared copy elsewhere.

LockDown Browser IS listed (user's call) and the product is *clearly built around it*: describe it as compatible Windows
software, wink hard, but never claim to defeat monitoring or proctoring. The joke is the implication; the claim is the
legal risk. See **Copy** below.

## Copy
Voice: dry, deadpan, confident. Short sentences. One punchline, then move on. Write like a student who has already
survived the semester and is doing you a favour by explaining it. Audience: 18–25, California, online, allergic to
corporate speak and to being talked down to. Contractions always. No exclamation marks. No emoji. No "revolutionary",
"seamless", "supercharge", "unlock your potential".

The running joke: **Responding Unlocked Browser is obviously the answer to LockDown Browser, but we only ever sell a
window with a Windows 10 PC in it.** Plausible deniability is the brand. Use "officially / unofficially", "supposedly
for school", "we'll let you connect the dots", "the implication is yours". Name LockDown Browser plainly in the hero,
the app list and the FAQ: clarity sells. Never write the claims **"bypass", "undetected", "beats proctoring",
"undetectable", "cheat-proof", "hack"** as product claims; the FAQ may ask "is this a bypass?" and answer with the
official claim instead of a yes. The honest line is: *it's a real Windows 10 PC, LockDown Browser is a Windows app,
and they were built for each other.* Say that; let the customer do the rest.

The inference rule: **describe the window, never the exploit.** "Not full screen, not a takeover", "like any other
app", "your desktop stays yours", "move it, resize it, minimise it". Do not write "you can screenshot", "switch
windows", "alt-tab", "multitask" or "look things up". If the reader has to say "wait, so I could…" you got it right.

Thesis lines: "It's not a trick. It's a window." / "A whole PC. In one window." / "That's the whole claim. The rest is
implication." / footer: "The implication is yours."

Name: **Responding Unlocked Browser** (metadata, legal, footer copyright). **Unlocked Browser** in tight UI (header,
dashboard sidebar, page titles). The hardware is always **the Key** / **your Key**, never "the SuperVM Key". Never
write SuperVM.

Explain the benefit (a whole PC runs in a window on the laptop you own, one click, no installs, files persist, one Key =
one laptop, buy only the days you need, 50% student discount) and keep the steps boringly simple. Humour lives in the
asides, never in place of the facts, the price or the CTA.

## ONE MODE ONLY
There is no dark mode and no theme toggle. Design for the single light blue/yellow theme; don't write `dark:` variants,
`prefers-color-scheme` logic, or `theme="auto"/"dark"` props (use light). Dark *sections* (navy bands) are fine.

## Colour: BLUE + YELLOW ONLY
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
Manrope, Geist CDN @font-face, Inter). Make them `font-family: inherit` / `var(--font-sans)`. Headings: semibold,
tight tracking. Highlight the key word of a headline with `<mark className="marker">word</mark>` (yellow marker).

## Building blocks (use them, don't reinvent)
- `@/components/brand/super-key` → `<SuperKey colorway="midnight|sun" float live keyId shadow />` is the product render.
- `@/components/brand/section-heading` → `<Section id tone="default|ice|navy">` + `<SectionHeading eyebrow title description align tone />`.
- `@/components/site/logo` → `LogoMark` / `Logo` (globe + unlocked padlock).
- Buttons: primary CTA = yellow pill (`bg-brand-yellow text-brand-navy hover:bg-brand-amber rounded-full font-semibold`);
  secondary = navy/outline pill. CTA text: "Get your Key" (→ /#pricing), "Open your window", "Connect".
- Rhythm: sections via `<Section>` (py-24/32, max-w-6xl). Cards: `rounded-3xl border border-border bg-card`.
- Images: only plain `<img>` from images.unsplash.com you've verified (curl → 200); student/laptop/gaming/design themes.

## Process rules for agents
Shared facts and copy live in `lib/site.ts`. Edit them there, never inline in a component. Don't edit app/globals.css,
components/brand/* or components/site/logo.tsx unless the task is explicitly about them. No npm install. Verify with
`npx tsc --noEmit` and `npx eslint <your files>`. Don't run `next build`/`next dev`, don't commit. Next.js 16: pages reading
searchParams must wrap the awaited part in <Suspense>.
