// Shared product facts. Every page/section reads from here. Do not hardcode prices elsewhere.
//
// PRODUCT STORY (source of truth):
// - Responding Unlocked Browser rents Windows virtual machines in the cloud, by the week (a single day is also sold).
// - Customers: professionals and students who need to run software on Windows for a while (Windows-only
//   business apps, Office, Adobe, engineering tools, developer tools) from the laptop they already have.
// - Say plainly what we sell. No exam or proctoring software, no winks, no "we don't ask", no jokes about
//   liability or rules. Customers install their own software and use their own licences.
// - Do NOT publish hardware specs or explain the implementation (no CPU/RAM/disk, no racks, no regions).
// - Access is via an Unlocked Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Buying: choose how many weeks (or days), then the key ships, then plug in, then one click into Windows.
// PRICES (set by the user 2026-11-21): $300 a week, $100 a day. Verified students get 50% off ($150 a week / $50 a day).

export const site = {
  name: "Responding Unlocked Browser",
  tagline: "Windows in the cloud, by the week.",
  description:
    "Windows virtual machines in the cloud, rented by the week for professionals and students. Plug in your USB Key, click Connect and run your Windows software from the laptop you already have.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Who it's for", href: "/#who-its-for" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Choose your weeks", body: "$300 a week, or $100 for a single day. Students pay half. Your USB Key is included and ships free with a week pass." },
    { step: 2, title: "Get your Key in the mail", body: "USPS to your door. We email you when it ships. Plug it in once and it pairs with your laptop." },
    { step: 3, title: "Click Connect", body: "Your Windows machine opens in a window on your laptop. Install your software and get to work." },
  ],
  keyFacts: [
    "Each Key has its own ID",
    "Protected by your password",
    "Works only with your laptop",
    "Lost it? Lock it from your account",
    "Nothing to install on your laptop",
  ],
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  {
    q: "What am I renting?",
    a: "A Windows virtual machine in the cloud for the weeks (or days) you choose, plus the USB Key that connects you to it. Only you can use it, and it opens in a window on your own laptop.",
  },
  {
    q: "Who is it for?",
    a: "Professionals and students who need Windows for a while: to run Windows-only software, test their work on Windows, or get through a project or a course from a Mac or a Chromebook without buying another computer.",
  },
  {
    q: "What can I run on it?",
    a: "Software that installs on Windows: Office, the Adobe apps, SolidWorks, MATLAB, Visual Studio, Python and your own tools. You install your software and use your own licences.",
  },
  {
    q: "Which laptops work?",
    a: "Mac, Chromebook, Linux or Windows, as long as it has a USB port and an internet connection. Nothing gets installed on your laptop.",
  },
  {
    q: "How does the Key work?",
    a: "Each Key has its own ID and is protected by your password. It pairs with the first laptop you plug it into and only works with that one, so nobody else can open your machine.",
  },
  {
    q: "When does my pass start, and what happens when it ends?",
    a: "Your time starts the first time you pair your Key, not when you pay. When it runs out, the Key stops connecting until you add more weeks or days from your account.",
  },
  {
    q: "Are my files kept between sessions?",
    a: "Yes. Your apps and files stay on your machine while your pass is active. Keep copies of anything important before your pass ends.",
  },
  {
    q: "How does the student discount work?",
    a: "Verify your school email at checkout and pay 50% less: $150 a week or $50 a day.",
  },
  {
    q: "How does the Key ship?",
    a: "US addresses only. Standard shipping is free with a week pass and $8.95 with a day pass; express is $39. We email you when it ships.",
  },
  {
    q: "What if I lose my Key?",
    a: "Lock it from your account so nobody can use it, then order a replacement. If your Key arrives broken or stops working through no fault of yours, we replace it free.",
  },
  {
    q: "Can I get a refund?",
    a: "All sales are final, so please check that the service fits your needs before you buy. If the service is down on our side, we add the days you could not use to your Key. The details are in our Terms.",
  },
  {
    q: "What is not allowed?",
    a: "Anything illegal, sharing your Key or password, or attacking other systems. The full rules are in our Terms.",
  },
] as const;

/** Examples of what customers run on their machine. */
export const apps = [
  { name: "Microsoft Office", kind: "Business", blurb: "Word, Excel and PowerPoint for Windows." },
  { name: "Business software", kind: "Business", blurb: "Accounting and line-of-business apps that only run on Windows." },
  { name: "Visual Studio", kind: "Development", blurb: "Build and debug .NET and C++ projects on Windows." },
  { name: "Python", kind: "Development", blurb: "Scripts, notebooks and data work." },
  { name: "Photoshop", kind: "Adobe", blurb: "Edit photos and designs." },
  { name: "Premiere Pro", kind: "Adobe", blurb: "Edit video." },
  { name: "Illustrator", kind: "Adobe", blurb: "Logos, posters and vector art." },
  { name: "SolidWorks", kind: "Engineering", blurb: "3D design and CAD." },
  { name: "MATLAB", kind: "Engineering", blurb: "Math, data and modelling." },
] as const;

/** Included with every plan. */
export const membershipPerks = [
  "Unlocked Key included",
  "Free shipping with a week pass",
  "Your own Windows machine in the cloud",
  "Install the software you need",
  "Your apps and files stay saved",
  "Free replacement if your Key breaks",
] as const;

export const studentDiscount = 0.5; // 50% off for verified students

export type Plan = {
  id: "day" | "week";
  name: string;
  unit: "day" | "week";
  days: number; // days per unit
  price: number; // USD per unit, before student discount. Key included; shipping free on week passes only.
  max: number; // most units you can buy at once
  blurb: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  { id: "day", name: "Day", unit: "day", days: 1, price: 100, max: 30, blurb: "For a one-off task, or to try it before you rent a week." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 300, max: 16, blurb: "Seven days with your own Windows machine. Made for projects, courses and busy weeks.", popular: true },
];

/** USD standard shipping on day passes. Free with a week pass. Keep in sync with backend STANDARD_SHIPPING_CENTS. */
export const standardShipping = 8.95;
export const shippingFor = (plan: Plan) => (plan.id === "week" ? 0 : standardShipping);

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
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (vercel.com)",
  termsVersion: "2026-11-25.1", // keep equal to TERMS_VERSION in the backend checkout route
} as const;
