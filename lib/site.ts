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
  tagline: "Your laptop, unlocked.",
  description:
    "SuperVM is a full Windows PC in the cloud that lives behind a tiny USB key. Plug the SuperVM Key into your laptop and run Canvas, LockDown Browser, Minecraft, the Adobe suite and every app your classes need — in one click.",
  email: "hello@supervm.com",
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Apps", href: "/#apps" },
    { label: "Membership", href: "/pricing" },
    { label: "Features", href: "/features" },
  ],
  howItWorks: [
    { step: 1, title: "Join SuperVM", body: "Pick a membership — a month, a semester or a year. The Key is included free." },
    { step: 2, title: "Your Key ships", body: "A SuperVM Key arrives in 2–4 days. It has its own ID and an encrypted passkey." },
    { step: 3, title: "Plug in once", body: "It pairs to your laptop and your password. Nobody else can copy it or use it." },
    { step: 4, title: "One click, every app", body: "Hit Connect. Windows opens on your screen with your apps ready to go." },
  ],
  keyFacts: [
    "Unique Key ID, hashed passkey",
    "Encrypted with your own password",
    "Pairs to one laptop — can't be cloned",
    "Lost it? Lock it from your dashboard",
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 11 Pro" },
} as const;

/** The apps students run through SuperVM. `kind` drives copy, not colour. */
export const apps = [
  { name: "Canvas", kind: "Coursework", blurb: "Submit, quiz and check grades in a full desktop browser." },
  { name: "LockDown Browser", kind: "Coursework", blurb: "Windows-only exam software, on the laptop you already have." },
  { name: "Minecraft", kind: "Play", blurb: "Java Edition, mods and servers — even on a Chromebook." },
  { name: "Photoshop", kind: "Adobe", blurb: "The full Adobe suite, GPU-accelerated." },
  { name: "Premiere Pro", kind: "Adobe", blurb: "Edit 4K projects without melting your laptop." },
  { name: "Illustrator", kind: "Adobe", blurb: "Vector work for design class and portfolios." },
  { name: "Microsoft Office", kind: "Coursework", blurb: "Excel macros, Access and everything Windows-only." },
  { name: "SolidWorks", kind: "Engineering", blurb: "Windows-only CAD for engineering courses." },
  { name: "MATLAB", kind: "Engineering", blurb: "Heavy maths and toolboxes, cloud-powered." },
] as const;

/** Whoop-style: everything included with membership. */
export const membershipPerks = [
  "SuperVM Key included — free",
  "Windows 11 Pro cloud PC",
  "Every app you install, kept between sessions",
  "Free replacement Key if yours breaks",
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
