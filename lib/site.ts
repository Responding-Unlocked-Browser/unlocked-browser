// Shared product facts. Every page/section reads from here. Do not hardcode prices elsewhere.
//
// PRODUCT MODEL (source of truth):
// - Responding Unlocked Browser is a Windows VM hosted in the cloud.
// - The pitch is a LockDown Browser bypass, said out loud and with a grin, because the mechanism is
//   the funny part: LockDown Browser locks down the PC it runs on, and ours is a real PC in a datacenter.
//   Nothing is spoofed. The exam app inspects a genuine Windows 11 Pro machine and never meets the laptop.
// - Access is via an Unlocked Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Once plugged in, a frictionless app connects to the Windows VM in ONE CLICK.
// - Buying: choose how many days or weeks, then the key ships, then plug in, then one click into Windows.
//   Every purchase ships a new key loaded with that many days. The backend manages everything else.
// AUDIENCE: students. The pitch: your laptop (Chromebook, MacBook, cheap school laptop) runs every app
// your classes need, and the exam app gets a computer of its own to be suspicious about.
// BUSINESS MODEL (Whoop-style): you buy days or weeks of access; the Key ships free with it. The Key is the hero object.
// PRICES (set by the user 2026-11-21): $100 a day, $300 a week. Verified students get 50% off everything ($50 a day / $150 a week).
// LockDown Browser: the hero use case, never a footnote. Jokey and direct, but always honest about the mechanism
// (a real cloud Windows PC, not a hack), and always defer to the school's own exam rules.

export const site = {
  name: "Responding Unlocked Browser",
  tagline: "Windows on any laptop.",
  description:
    "The cloud PC LockDown Browser thinks is yours. A real Windows 11 machine in a datacenter, unlocked by a USB Key. Your laptop opens the window; the PC in the rack sits the exam. Canvas, Minecraft and Adobe are also on board.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Exams", href: "/#exams" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Pick days or weeks", body: "$100 a day or $300 a week. Students pay half. The Unlocked Key ships free and is included, because a locked cloud PC is just a very expensive paperweight." },
    { step: 2, title: "Get your Key in the mail", body: "It arrives in 2-4 days. Faster than your school fixes the Wi-Fi, and with better packaging." },
    { step: 3, title: "Plug in and click Connect", body: "A real Windows 11 PC opens in a datacenter. LockDown Browser never sees your laptop. Your laptop takes the credit." },
  ],
  keyFacts: [
    "Each Key has its own ID",
    "Protected by your password",
    "Works only with your laptop",
    "Lost it? Lock it from your account",
    "One computer for the exam, one for everything else",
    "The laptop takes all the credit",
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 11 Pro" },
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  {
    q: "Is this what I think it is?",
    a: "It is a real Windows 11 PC in a datacenter. LockDown Browser locks down the computer it is running on, and it runs on this one. Your laptop is not even in the room. Draw your own conclusions.",
  },
  {
    q: "So you are saying it is cheating?",
    a: "We are saying it is cloud computing. Your school may have another word for it. Check the rules, use your judgement, and do not name us in the group chat.",
  },
  {
    q: "Can LockDown Browser tell?",
    a: "It sees a normal Windows 11 Pro machine with 8 vCPU and nothing suspicious, because that is exactly what it is. It does not see your laptop, your phone, your notes or your energy drink. It is a very trusting app. We like that about it.",
  },
  {
    q: "Is this a real product or a joke?",
    a: "Both. It is a real Windows 11 Pro PC with 8 vCPU, 16 GB of RAM and 256 GB of NVMe, streamed to your laptop in one click, with a USB Key in the post. The name is the joke. The computer is the product.",
  },
  {
    q: "Why is it called Responding Unlocked Browser?",
    a: "Because the app you need is called LockDown Browser and the name made us laugh. The 8 vCPUs are not a joke.",
  },
  {
    q: "What am I buying?",
    a: "Days or weeks on a Windows 11 PC in a datacenter, plus the USB Key that unlocks it. The Key ships free and is included in the price. You are not buying a laptop. You are buying the part where your laptop gets off the hook.",
  },
  {
    q: "How does the student discount work?",
    a: "Verify with your school email at checkout and pay 50% less: $50 a day or $150 a week. Finally, a return on that tuition.",
  },
  {
    q: "Which laptops work?",
    a: "Anything with a USB port and internet: Mac, Chromebook, Linux, Windows, and the one in the drawer. The Key pairs with the first laptop you plug it into and stays loyal. Suspiciously loyal.",
  },
  {
    q: "Which apps can I run?",
    a: "Anything that runs on Windows: Canvas, LockDown Browser, Minecraft: Java Edition, Photoshop, Premiere Pro, Office, SolidWorks, MATLAB. If it installs on Windows, it installs here, on the other side of the stream. Follow your school's rules for exams. The rest is between you and your other tabs.",
  },
  {
    q: "Can someone else use my Key?",
    a: "No. It works with one laptop and your password. If you lose it, lock it from your account and order a replacement. The Key is loyal. The Key is not naive.",
  },
  {
    q: "What happens when my days run out?",
    a: "Your Key stops connecting until you add more days. Think gym membership, except you notice immediately and the deadline notices before you.",
  },
  {
    q: "How fast does the Key ship?",
    a: "Free shipping, 2-4 days. Faster than the school portal, slower than the panic.",
  },
  {
    q: "What is the catch?",
    a: "It is a cloud PC, so you need internet, the Key needs posting, and your school's rules still apply. That is also the plot, so we are comfortable calling it a catch.",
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
  "Free shipping",
  "Windows 11 Pro cloud PC",
  "LockDown Browser ready on arrival",
  "Your apps and files stay saved",
  "Free replacement if your Key breaks",
  "The laptop takes all the credit",
] as const;

export const shippingDays = "2-4 days";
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
  { id: "day", name: "Day", unit: "day", days: 1, price: 100, max: 30, blurb: "For one exam, one project or one late night you will describe as productive." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 300, max: 16, blurb: "For finals week: seven days, one PC, zero witnesses.", popular: true },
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
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (vercel.com)",
  termsVersion: "2026-11-23.2", // keep equal to TERMS_VERSION in the backend checkout route
} as const;
