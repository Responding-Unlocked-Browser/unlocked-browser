// Shared product facts. Every page/section reads from here — do not hardcode prices elsewhere.
//
// PRODUCT MODEL (source of truth):
// - Responding Unlocked Browser is a Windows VM hosted in the cloud.
// - Access is via a Unlocked Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Once plugged in, a frictionless app connects to the Windows VM in ONE CLICK.
// - Buying: choose how many days or weeks → the key ships to you → plug in → one click into Windows.
//   Every purchase ships a new key loaded with that many days. The backend manages everything else.
// AUDIENCE: students. The pitch: your laptop (Chromebook, MacBook, cheap school laptop) runs every app
// your classes need — Canvas, Minecraft, the Adobe suite, Office, SolidWorks — through the Unlocked Key.
// BUSINESS MODEL (Whoop-style): you buy days or weeks of access; the Key ships free with it. The Key is the hero object.
// PRICES (set by the user 2026-11-21): $100 a day, $300 a week. Verified students get 50% off everything ($50 a day / $150 a week).
// LockDown Browser: user wants it listed for marketing. Keep wording neutral (compatibility only) — never imply
// evading or bypassing exam proctoring.

export const site = {
  name: "Responding Unlocked Browser",
  tagline: "Windows on any laptop.",
  description:
    "A Windows PC in the cloud, unlocked by a USB Key. Plug the Key into your laptop, click Connect, and use Windows apps like Canvas, LockDown Browser, Minecraft and Adobe.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Apps", href: "/#apps" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Pick days or weeks", body: "$100 a day or $300 a week. Students get 50% off. The USB Key is included." },
    { step: 2, title: "Get your Key in the mail", body: "It ships free. We email you when it's on its way." },
    { step: 3, title: "Plug in and click Connect", body: "Windows opens on your laptop. Your apps are ready to use." },
  ],
  keyFacts: [
    "Each Key has its own ID",
    "Protected by your password",
    "Works only with your laptop",
    "Lost it? Lock it from your account",
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 11 Pro" },
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  { q: "What am I buying?", a: "Days or weeks on a Windows PC that runs in the cloud, plus a USB Key that unlocks it. The Key is included." },
  { q: "How does the student discount work?", a: "Verify with your school email at checkout and you pay 50% less: $50 a day or $150 a week." },
  { q: "Which laptops work?", a: "Any laptop with a USB port and internet: Mac, Chromebook, Linux or Windows. The Key pairs to the first laptop you plug it into." },
  { q: "Which apps can I run?", a: "Anything that runs on Windows 11, including Canvas, LockDown Browser, Minecraft, Photoshop, Premiere Pro, Office, SolidWorks and MATLAB. Always follow your school's rules for exams." },
  { q: "Can someone else use my Key?", a: "No. It works only with your laptop and your password. If you lose it, lock it from your account and order a replacement." },
  { q: "What happens when my days run out?", a: "Your Key stops connecting until you add more days." },
  { q: "How does the Key ship?", a: "Free shipping to US addresses. We email you when it's on its way." },
] as const;

/** The apps students run through Responding Unlocked Browser. */
export const apps = [
  { name: "Canvas", kind: "School", blurb: "Classes, assignments and grades." },
  { name: "LockDown Browser", kind: "School", blurb: "The Windows exam app your school uses." },
  { name: "Minecraft", kind: "Games", blurb: "Java Edition and mods, even on a Chromebook." },
  { name: "Photoshop", kind: "Adobe", blurb: "Edit photos and designs." },
  { name: "Premiere Pro", kind: "Adobe", blurb: "Edit video." },
  { name: "Illustrator", kind: "Adobe", blurb: "Logos, posters and vector art." },
  { name: "Microsoft Office", kind: "School", blurb: "Word, Excel and PowerPoint for Windows." },
  { name: "SolidWorks", kind: "Engineering", blurb: "3D design for engineering classes." },
  { name: "MATLAB", kind: "Engineering", blurb: "Math and data for STEM classes." },
] as const;

/** Included with every plan. */
export const membershipPerks = [
  "Unlocked Key included",
  "Free shipping",
  "Windows 11 Pro cloud PC",
  "Your apps and files stay saved",
  "Free replacement if your Key breaks",
] as const;

export const studentDiscount = 0.5; // 50% off for verified students

export type Plan = {
  id: "day" | "week";
  name: string;
  unit: "day" | "week";
  days: number; // days per unit
  price: number; // USD per unit, before student discount. Key + shipping included.
  max: number; // most units you can buy at once
  blurb: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  { id: "day", name: "Day", unit: "day", days: 1, price: 100, max: 30, blurb: "For one exam, one project or one late night." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 300, max: 16, blurb: "For finals week or a big project.", popular: true },
];

export const getPlan = (id?: string | null) => plans.find((p) => p.id === id) ?? plans[1];
export const studentPrice = (price: number) => Math.round(price * (1 - studentDiscount));
export const clampQty = (plan: Plan, qty: number) => Math.max(1, Math.min(plan.max, Math.round(qty) || 1));
/** Total for `qty` units of a plan, optionally with the student discount. */
export const priceFor = (plan: Plan, qty: number, student = false) => {
  const total = plan.price * clampQty(plan, qty);
  return student ? studentPrice(total) : total;
};
export const planLabel = (plan: Plan, qty: number) => {
  const n = clampQty(plan, qty);
  return `${n} ${plan.unit}${n === 1 ? "" : "s"}`;
};

/**
 * Legal identity of the seller (required in France: LCEN art. 6 "mentions légales", Code de la consommation).
 * The business is a French individual business (EI); fill the blanks before relying on the pages.
 * Empty SIRET/VAT rows are hidden on /legal (fill them once registered).
 */
export const legal = {
  owner: "Armine Rad", // full legal name of the business owner (as on Stripe)
  status: "Entrepreneur individuel (EI), France",
  siret: "", // 14 digits
  address: "15 Rue Auguste Renoir, 78400 Chatou, France", // business address in France
  phone: "+33 7 61 20 55 07",
  vat: "", // e.g. "FR12345678901", or "TVA non applicable, art. 293 B du CGI"
  mediator: { name: "", url: "" }, // consumer mediator (Code de la consommation L612-1), mandatory for B2C sales
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA — vercel.com",
  termsVersion: "2026-11-23.4", // keep equal to TERMS_VERSION in the backend checkout route
} as const;
