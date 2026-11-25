// Shared product facts. Every page/section reads from here. Do not hardcode prices elsewhere.
//
// PRODUCT STORY (source of truth):
// - Responding Unlocked Browser is a Windows virtual machine in the cloud, rented by the day or week.
// - Do NOT publish hardware specs or explain the implementation (no CPU/RAM/disk, no racks, no regions).
//   Never claim to be a cheat. We rent a Windows virtual machine; people happen to run LockDown Browser
//   on it, we do not ask why, and we are not liable. The wink does the selling, the disclaimer does the rest.
// - The mechanism is real and honest: LockDown Browser locks down the computer it runs on, and ours runs
//   on a cloud computer, not the student's laptop. Nothing is spoofed; the exam app simply never meets the laptop.
// - Sell to students: any laptop works, nothing to install, one USB Key, one click, exam tomorrow.
// - Access is via an Unlocked Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Buying: choose how many days or weeks, then the key ships, then plug in, then one click into Windows.
// PRICES (set by the user 2026-11-21): $100 a day, $300 a week. Verified students get 50% off ($50 a day / $150 a week).
// Always defer to the school's own exam rules. We sell a cloud PC, not a moral position.

export const site = {
  name: "Responding Unlocked Browser",
  tagline: "Windows on any laptop.",
  description:
    "The cloud PC LockDown Browser thinks is yours. A Windows virtual machine, rented by the day. What you run on it is your business. Plug in the Unlocked Key, click Connect, and let the exam app lock down a computer that is not in your bag.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Exams", href: "/#exams" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Pick days or weeks", body: "$100 a day or $300 a week. Students pay half. The Unlocked Key is included, and ships free with a week pass." },
    { step: 2, title: "Get your Key in the mail", body: "USPS to your door, free with a week pass. We email you when it is on its way, and the exam app cannot tell how it got there." },
    { step: 3, title: "Plug in and click Connect", body: "A Windows computer opens in the cloud. LockDown Browser moves in, and your laptop is free to get on with its life." },
  ],
  keyFacts: [
    "Each Key has its own ID",
    "Protected by your password",
    "Works only with your laptop",
    "Lost it? Lock it from your account",
    "One Key, one laptop, one alibi",
    "Your laptop never has to meet the exam app",
  ],
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  {
    q: "Is this a LockDown Browser thing?",
    a: "It is a Windows virtual machine in the cloud, rented by the day. LockDown Browser runs on Windows, so it runs here. Officially, that is all we know. Unofficially, we do not ask what you do with it, and we are not liable either way.",
  },
  {
    q: "Is that... cheating?",
    a: "That is between you, your school and the group chat. We sell a cloud PC. Read your academic-integrity policy, make your choice, and do not name us in the group chat.",
  },
  {
    q: "Can LockDown Browser tell?",
    a: "It sees a Windows computer, because it is a Windows computer. It does not see your laptop, your notes, your phone or your energy drink. It is not looking for them. It is looking for an exam, and it has found one. It is having a lovely time.",
  },
  {
    q: "Is this a real product or a joke?",
    a: "Both, and only one of those needs to work. The joke is the name and this website. The product is a Windows virtual machine in the cloud that streams to your laptop, runs the software you ask it to and comes back. The computer works.",
  },
  {
    q: "Why is it called Responding Unlocked Browser?",
    a: "Because the app you need is called LockDown Browser and the name made us laugh. Also because 'A Cloud Windows PC With a Remarkably Good Alibi' would not fit on the Key.",
  },
  {
    q: "What am I buying?",
    a: "A Windows computer in the cloud for the days or weeks you choose, and the Unlocked Key that unlocks it. The Key ships free with a week pass. You are not buying a laptop. You are buying the part where your laptop gets the evening off.",
  },
  {
    q: "How does the student discount work?",
    a: "Verify with your school email at checkout and pay 50% less: $50 a day or $150 a week. Finally, a return on that tuition and a reason to keep the email after graduation.",
  },
  {
    q: "Which laptops work?",
    a: "If it has a USB port and a screen, it works: Mac, Chromebook, Linux, Windows, the one in the drawer. The Key pairs with the first laptop it meets and stays loyal. Suspiciously loyal.",
  },
  {
    q: "Which apps can I run?",
    a: "Everything that runs on Windows, which is the point: LockDown Browser, Canvas, Office, the Adobe suite, Minecraft, MATLAB. If it installs on Windows, it installs here, including the app you bought this for. Follow your school's rules for exams.",
  },
  {
    q: "Can someone else use my Key?",
    a: "No. One laptop, one password, one user, one alibi. If you lose it, lock it from your account and order a replacement. The Key is loyal. The Key is not naive.",
  },
  {
    q: "What happens when my days run out?",
    a: "Your Key stops connecting until you add more days. Think gym membership, except you notice immediately and the deadline notices before you.",
  },
  {
    q: "How does the Key ship?",
    a: "US addresses only. Standard shipping is free with a week pass and $8.95 with a day pass; express is $39. We email you when it is on its way. Faster than the school portal, we are told.",
  },
  {
    q: "What is the catch?",
    a: "No catch. You need internet, the Key needs posting, and your school's rules still apply. We rent you a Windows PC and ask no questions. What you run on it is between you and your timetable, and we are not liable either way.",
  },
  {
    q: "Shouldn't I just buy a cheap Windows laptop?",
    a: "You could. It would run the app once, then live in your bag and judge you. This is cheaper, works with the laptop you already like, and has no opinions about your notes. Also, you can tell your parents it is not a laptop.",
  },
] as const;

/** The apps students run through Responding Unlocked Browser. */
export const apps = [
  { name: "Canvas", kind: "School", blurb: "Classes, assignments and grades." },
  { name: "LockDown Browser", kind: "School", blurb: "The Windows exam app your school trusts. It asked for a computer. It got one. It just did not get yours." },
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
  "Free shipping with a week pass",
  "One Windows PC in the cloud",
  "LockDown Browser ready on arrival",
  "Your apps and files stay saved",
  "Free replacement if your Key breaks",
  "The laptop takes all the credit",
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
  { id: "day", name: "Day", unit: "day", days: 1, price: 100, max: 30, blurb: "For one exam, one project or one late night you will describe as productive." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 300, max: 16, blurb: "For finals week: seven days, one PC, zero witnesses.", popular: true },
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
