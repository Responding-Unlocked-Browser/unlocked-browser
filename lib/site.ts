// Shared product facts. Every page/section reads from here — do not hardcode prices elsewhere.
//
// PRODUCT MODEL (source of truth):
// - SuperVM is a Windows VM hosted in the cloud.
// - Access is via a SuperVM Key: a USB flash drive holding a hashed, password-encrypted passkey with a unique ID.
// - The key is one-time pairing: the first computer it's plugged into becomes its only computer. It can't be
//   copied, cloned, or used by anyone else (password is personal).
// - Once plugged in, a frictionless app connects to the Windows VM in ONE CLICK.
// - Buying: choose how many days or weeks → the key ships to you → plug in → one click into Windows.
//   Every purchase ships a new key loaded with that many days. The backend manages everything else.
// AUDIENCE: students. The pitch: your laptop (Chromebook, MacBook, cheap school laptop) runs every app
// your classes need — Canvas, Minecraft, the Adobe suite, Office, SolidWorks — through the SuperVM Key.
// BUSINESS MODEL (Whoop-style): you buy a membership; the Key ships free with it. The Key is the hero object.
// LockDown Browser: user wants it listed for marketing. Keep wording neutral (compatibility only) — never imply
// evading or bypassing exam proctoring.

export const site = {
  name: "SuperVM",
  tagline: "Windows on any laptop.",
  description:
    "A Windows PC in the cloud, unlocked by a USB Key. Plug the Key into your laptop, click Connect, and use Windows apps like Canvas, LockDown Browser, Minecraft and Adobe.",
  email: "hello@supervm.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Apps", href: "/#apps" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  howItWorks: [
    { step: 1, title: "Pick a membership", body: "Month, semester or school year. The USB Key is included." },
    { step: 2, title: "Get your Key in the mail", body: "It ships free and arrives in 2–4 days." },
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
  { q: "What am I buying?", a: "A membership to a Windows PC that runs in the cloud, plus a USB Key that unlocks it. The Key is included with every membership." },
  { q: "Which laptops work?", a: "Any laptop with a USB port and internet: Mac, Chromebook, Linux or Windows. The Key pairs to the first laptop you plug it into." },
  { q: "Which apps can I run?", a: "Anything that runs on Windows 11, including Canvas, LockDown Browser, Minecraft, Photoshop, Premiere Pro, Office, SolidWorks and MATLAB. Always follow your school's rules for exams." },
  { q: "Can someone else use my Key?", a: "No. It works only with your laptop and your password. If you lose it, lock it from your account and order a replacement." },
  { q: "What happens when my membership ends?", a: "Your Key stops connecting until you renew." },
  { q: "How fast does the Key ship?", a: "Free shipping, 2–4 days." },
] as const;

/** The apps students run through SuperVM. */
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

/** Whoop-style: everything included with membership. */
export const membershipPerks = [
  "SuperVM Key included — free",
  "Windows 11 Pro cloud PC",
  "Your apps and files stay saved",
  "Free replacement if your Key breaks",
  "Cancel any time",
] as const;

export const shippingDays = "2–4 days";
export const pricePerExtraDay = 0.9; // USD, custom-length memberships
export const minDays = 7;
export const maxDays = 365;

export type Pass = {
  id: "month" | "semester" | "year";
  name: string;
  days: number;
  price: number; // USD, Key + shipping included
  blurb: string;
  popular?: boolean;
  features: string[];
};

/** Memberships (named "passes" in code for history). Key ships free with each. */
export const passes: Pass[] = [
  { id: "month", name: "Month", days: 30, price: 24, blurb: "For a project, a deadline or finals week.",
    features: ["30 days of Windows 11 Pro", "SuperVM Key included", "256 GB cloud storage", "One-click connect"] },
  { id: "semester", name: "Semester", days: 120, price: 79, blurb: "A full term of every app you need.", popular: true,
    features: ["120 days of Windows 11 Pro", "SuperVM Key included", "512 GB cloud storage", "Snapshots & backups"] },
  { id: "year", name: "School Year", days: 365, price: 179, blurb: "Lowest price per day, all year.",
    features: ["365 days of Windows 11 Pro", "SuperVM Key included", "1 TB cloud storage", "Priority support"] },
];

export const getPass = (id?: string | null) => passes.find((p) => p.id === id) ?? passes[1];
export const pricePerDay = (p: Pass) => (p.price / p.days).toFixed(2);
/** Price for a custom number of days (checkout duration picker). */
export const priceForDays = (days: number) => Math.round(Math.max(minDays, Math.min(maxDays, days)) * pricePerExtraDay + 5);
