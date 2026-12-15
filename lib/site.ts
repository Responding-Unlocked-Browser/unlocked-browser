// Shared product facts. Every page/section reads from here. Do not hardcode prices elsewhere.
//
// PRODUCT STORY (source of truth, rewritten 2026-12-09):
// - A Windows virtual machine in the cloud, rented by the day or the week. Nothing else.
// - Access: download the app (Mac or Windows), sign in with your account from this site, click Connect.
// - No USB key, no student discount, no exam software. The name is an inside joke: never explain it on the site.
// - Do NOT publish hardware specs or implementation detail (no CPU/RAM/disk, no racks, no regions).
// PRICES (launch, set 2026-12-09): $30 a day, $100 a week, no student discount. Keep in sync with backend lib/pricing.ts, which decides the real charge.

export const site = {
  name: "Responding Unlocked Browser",
  tagline: "Windows, in the cloud.",
  description:
    "A real Windows PC in the cloud, rented by the day or the week. Install the app on your Mac or PC, sign in, click Connect.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Apps", href: "/#apps" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Download", href: "/#download" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Pick days or weeks", body: "$30 a day or $100 a week. Pay once, no subscription." },
    { step: 2, title: "Download the app", body: "For Mac or Windows. Sign in with the account you bought with." },
    { step: 3, title: "Click Connect", body: "Your Windows PC opens in a window. Your apps and files are where you left them." },
  ],
} as const;

/** Mac and Windows apps, self-hosted under /public/downloads. Bump each version with its file name. */
export const appVersions = { mac: "0.4.7", windows: "0.5.0" } as const;
export const downloads = {
  mac: "/downloads/Responding-Unlocked-Browser-0.4.7.dmg",
  windows: "/downloads/Responding-Unlocked-Browser-0.5.0-windows.zip",
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  {
    q: "What am I buying?",
    a: "Access to your own Windows virtual machine in the cloud for the days or weeks you choose. It streams to your computer through our app.",
  },
  {
    q: "Which computers work?",
    a: "The app runs on Mac and Windows. You need a steady internet connection; the faster, the smoother.",
  },
  {
    q: "Which apps can I run?",
    a: "Anything that runs on Windows: Office, the Adobe suite, SolidWorks, MATLAB, games and more. You are responsible for the licences of the software you install.",
  },
  {
    q: "Are my files kept between sessions?",
    a: "Yes. Your apps and files stay on your PC while you have days left. Keep copies of anything important before your access ends.",
  },
  {
    q: "When do my days start?",
    a: "At your first connection. Days are counted in a row from then.",
  },
  {
    q: "What happens when my days run out?",
    a: "The app stops connecting until you add more days from your account.",
  },
  {
    q: "Is it a subscription?",
    a: "No. You pay once for the days or weeks you pick. Nothing renews on its own.",
  },
  {
    q: "Is there a referral program?",
    a: "Yes, as a launch offer. Friends get 10% off their first order with your code, and you earn 10% to 20% of what they buy, paid in cash. Your code is in your account.",
  },
  {
    q: "Can I share my account?",
    a: "No. One account, one person. Your PC is yours alone.",
  },
] as const;

/** Included with every plan. */
export const membershipPerks = [
  "One Windows PC in the cloud",
  "Apps for Mac and Windows",
  "Your apps and files stay saved",
  "No subscription",
] as const;

export type Plan = {
  id: "day" | "week";
  name: string;
  unit: "day" | "week";
  days: number; // days per unit
  price: number; // USD per unit
  max: number; // most units you can buy at once
  blurb: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  { id: "day", name: "Day", unit: "day", days: 1, price: 30, max: 30, blurb: "For a one-off project or a single session." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 100, max: 16, blurb: "Seven days in a row for the price of about three.", popular: true },
];

/** The week vs. the same days bought one by one (the honest comparison, no made-up "was" price). */
export const weekSaving = (plan: Plan) => {
  const day = plans.find((p) => p.id === "day");
  if (plan.unit !== "week" || !day) return null;
  const daysPrice = day.price * plan.days;
  return { daysPrice, pct: Math.floor((1 - plan.price / daysPrice) * 100) };
};

export const getPlan = (id?: string | null) => plans.find((p) => p.id === id) ?? plans[1];
export const clampQty = (plan: Plan, qty: number) => Math.max(1, Math.min(plan.max, Math.round(qty) || 1));
/** Total for `qty` units of a plan. */
export const priceFor = (plan: Plan, qty: number) => plan.price * clampQty(plan, qty);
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
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (vercel.com)",
  termsVersion: "2026-11-25.1", // keep equal to TERMS_VERSION in the backend checkout route
} as const;
