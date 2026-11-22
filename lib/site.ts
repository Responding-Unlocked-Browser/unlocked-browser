// Shared product facts. Every page/section reads from here. Do not hardcode prices elsewhere.
//
// PRODUCT MODEL (source of truth):
// - Responding Unlocked Browser is a Windows 10 PC hosted in the cloud, shown in a window on the user's desktop.
// - Access is via a USB Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Once plugged in, a frictionless app connects to the Windows 10 PC in ONE CLICK, in a window. Not a takeover.
// - Buying: choose how many days or weeks → the key ships to you → plug in → one click into Windows.
//   Every purchase ships a new key loaded with that many days. The backend manages everything else.
// AUDIENCE: 18–25 students in California. The pitch: your laptop (Linux laptop, MacBook, cheap school laptop) gets
// a whole Windows 10 PC in a window: LockDown Browser, Canvas, Minecraft, the Adobe suite, Office, SolidWorks.
// BUSINESS MODEL (Whoop-style): you buy days or weeks of access; the Key ships free with it. The Key is the hero object.
// PRICES (set by the user 2026-11-21): $100 a day, $200 a week. Verified students get 50% off everything ($50 a day / $100 a week).
// COPY RULE: lead with the window, not the VM. Never say "VM" or "virtual machine"; say "PC in a window". Cloud only
// appears in How it works and the terms, once the reader already pictures a window. People should work out for
// themselves that they can switch windows and screenshot; never list those as features.
// LockDown Browser: list it as compatible Windows software. The copy winks hard ("it's a Windows PC, connect the dots")
// but never claims to defeat monitoring or proctoring. The joke is the implication; the claim is the legal risk.

export const site = {
  name: "Responding Unlocked Browser",
  shortName: "Unlocked Browser",
  wordmark: { top: "Responding", bottom: "Unlocked Browser" },
  tagline: "The PC your syllabus assumed you already own.",
  description:
    "A real Windows 10 PC in a window on your desktop, unlocked by a USB Key. Plug the Key into your Mac or Linux laptop, click Connect, and run LockDown Browser, Photoshop and Office without leaving your desktop. The Key ships free.",
  email: "hello@respondingunlockedbrowser.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
  ],
  howItWorks: [
    { step: 1, title: "Pick days or weeks", body: "Buy only the time you need. The USB Key comes with it. No subscription, no auto-renewal, no surprise charge." },
    { step: 2, title: "The Key shows up", body: "Ships free, arrives in 2–4 days. It's a tiny USB drive with your days loaded on it. Check the envelope, not the recycling." },
    {
      step: 3,
      title: "Plug in. Click Connect.",
      body: "A window opens on your desktop with a whole Windows 10 PC inside. Drag it, resize it, minimise it. It behaves like every other app, because it is one.",
    },
  ],
  howItWorksNote:
    "Under the hood, your window is a real Windows 10 PC running in the cloud. You don't need to know what that means. You just need the window.",
  keyFacts: [
    "One Key, one laptop. Committed.",
    "Your password, not ours",
    "Pairs to the first laptop it meets",
    "Lost it? Lock it from your account",
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 10 Pro" },
} as const;

/** Short answers, shown on the home page and pricing page. */
export const faq = [
  {
    q: "What am I actually buying?",
    a: "Days or weeks on a real Windows 10 PC that opens in a window on your desktop, plus a USB Key that unlocks it. The Key ships free and is included. Plug it in, click Connect, and the window is yours until the days run out.",
  },
  {
    q: "So... is this a LockDown Browser bypass?",
    a: "Officially: it's a real Windows 10 PC in a window, and LockDown Browser is a Windows app that runs on Windows PCs. Unofficially: read that sentence again, a little slower.",
  },
  {
    q: "I have a MacBook / Linux laptop. Does it still work?",
    a: "Yes, those are the whole point. Mac, Windows, Linux, or the school loaner with the missing key: if it has a USB port and internet, it works. Your laptop shows the window; the PC lives inside it.",
  },
  {
    q: "Do I have to install anything?",
    a: "No. Plug in the Key, click Connect, and a window opens with Windows 10 already inside. If you can open a PDF, you can open a PC. If you can't open a PDF, consider this your character arc.",
  },
  {
    q: "Does it take over my laptop?",
    a: "No. It's a window, like any other app: not full screen, not a takeover. Move it, resize it, minimise it. Your desktop, your tabs and your stuff stay exactly where they are, which is honestly half the point.",
  },
  {
    q: "Can someone else use my Key?",
    a: "No. It pairs to one laptop and one password, and it can't be copied. Lost it? Lock it from your account and order a replacement. Your remaining days come with you. Tell your roommate it's a metaphor.",
  },
  {
    q: "What happens when my days run out?",
    a: "The Key stops connecting and the window closes. Add more days whenever: before the deadline, after the all-nighter, or during the walk to class. No subscription, no auto-renewal, no surprise charge.",
  },
  {
    q: "How does the student discount work?",
    a: "Verify with a school email at checkout and everything is 50% off: $50 a day, $100 a week. Yes, the same school that requires the Windows app. Consider it a rebate for the group projects.",
  },
  {
    q: "Is this allowed by my school?",
    a: "You're not skipping the app. You're running it on a real Windows 10 PC, exactly as it was built. Every school is different, so follow yours, including exam rules. We can't speak for your professor, and honestly, neither can the syllabus.",
  },
  {
    q: "How fast does the Key ship?",
    a: "Free, in 2–4 days. Faster than most grade appeals, slower than your group chat inventing a deadline.",
  },
] as const;

/** The apps students run through the Unlocked Browser. */
export const apps = [
  { name: "Canvas", kind: "School", blurb: "Classes, assignments, grades and the 11:58 p.m. panic." },
  { name: "LockDown Browser", kind: "School", blurb: "The Windows exam app your school swears by. Runs in the window. On Windows. As intended." },
  { name: "Minecraft", kind: "Games", blurb: "Java Edition and mods, even on the Linux laptop you were 'gifted'." },
  { name: "Photoshop", kind: "Adobe", blurb: "For editing photos, and your major." },
  { name: "Premiere Pro", kind: "Adobe", blurb: "Video projects, 4 a.m. renders, one timeline." },
  { name: "Illustrator", kind: "Adobe", blurb: "Logos, posters, vector art and a professor's very specific taste." },
  { name: "Microsoft Office", kind: "School", blurb: "Word, Excel and PowerPoint for Windows: every button present." },
  { name: "SolidWorks", kind: "Engineering", blurb: "3D design for engineering classes and Mac users done with workarounds." },
  { name: "MATLAB", kind: "Engineering", blurb: "Math, data, and the one plot your report absolutely needs." },
] as const;

/** What students run through the Unlocked Browser, grouped for the home page. */
export const appGroups = [
  { kind: "Exams", apps: "LockDown Browser, Canvas: in Windows, where they were built to run" },
  { kind: "Design", apps: "Photoshop, Premiere Pro, Illustrator: the full versions" },
  { kind: "Engineering", apps: "SolidWorks, MATLAB: two reasons not to switch to a Mac" },
  { kind: "Office", apps: "Word, Excel, PowerPoint: every button, not the web version" },
  { kind: "Games", apps: "Minecraft Java Edition, mods included. Priorities negotiable." },
] as const;

/** Included with every plan. */
export const membershipPerks = [
  "Your Key included",
  "Free shipping in 2–4 days",
  "Windows 10 Pro PC in a window",
  "Your apps and files wait for you",
  "Free replacement if your Key dies",
] as const;

export const shippingDays = "2–4 days";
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
  { id: "day", name: "Day", unit: "day", days: 1, price: 100, max: 30, blurb: "One deadline, one exam, or one \"wait, that's due when?\" moment." },
  { id: "week", name: "Week", unit: "week", days: 7, price: 200, max: 16, blurb: "Finals week, midterm season, or seven days of swearing you started early.", popular: true },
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
