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
export const site = {
  name: "SuperVM",
  tagline: "Your own Windows PC in the cloud. One key, one click.",
  description:
    "SuperVM is a Windows PC in the cloud that unlocks with a personal USB passkey. Choose how many days you need, we ship your SuperVM Key, plug it into your computer and connect to Windows in one click.",
  email: "hello@supervm.com",
  nav: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  howItWorks: [
    { step: 1, title: "Choose your days", body: "Pick how many days or weeks of Windows you need. Checkout takes a minute." },
    { step: 2, title: "Your key ships", body: "A SuperVM Key — a USB drive with a unique, encrypted passkey — arrives in 2–4 days." },
    { step: 3, title: "Plug in once, it pairs", body: "The key binds to your computer and your password. It can't be copied or used by anyone else." },
    { step: 4, title: "One click into Windows", body: "Hit Connect. Your Windows 11 cloud PC opens on your screen — Mac, Chromebook or Linux." },
  ],
  keyFacts: [
    "Unique key ID, hashed passkey",
    "Encrypted with your personal password",
    "Pairs to one computer — can't be cloned",
    "Lost it? Lock it from your dashboard",
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 11 Pro" },
} as const;

// Every pass ships a new SuperVM Key; shipping and the key are included in the price.
export const shippingDays = "2–4 days";
export const pricePerExtraDay = 1.1; // USD, used by the custom duration picker at checkout
export const minDays = 3;
export const maxDays = 365;

export type Pass = {
  id: "week" | "month" | "quarter" | "year";
  name: string;
  days: number;
  price: number; // USD, key + shipping included
  blurb: string;
  popular?: boolean;
  features: string[];
};

export const passes: Pass[] = [
  { id: "week", name: "1 Week", days: 7, price: 15, blurb: "A trip, a deadline, a quick project.",
    features: ["7 days of Windows 11 Pro", "SuperVM Key shipped free", "256 GB cloud storage", "One-click connect"] },
  { id: "month", name: "4 Weeks", days: 28, price: 39, blurb: "Everyday Windows apps for a month.", popular: true,
    features: ["28 days of Windows 11 Pro", "SuperVM Key shipped free", "GPU-accelerated desktop", "Priority support"] },
  { id: "quarter", name: "12 Weeks", days: 84, price: 99, blurb: "A semester or a long project.",
    features: ["84 days of Windows 11 Pro", "SuperVM Key shipped free", "512 GB cloud storage", "Snapshots & backups"] },
  { id: "year", name: "1 Year", days: 365, price: 299, blurb: "Lowest cost per day.",
    features: ["365 days of Windows 11 Pro", "SuperVM Key shipped free", "1 TB cloud storage", "Snapshots & backups"] },
];

export const getPass = (id?: string | null) => passes.find((p) => p.id === id) ?? passes[1];
export const pricePerDay = (p: Pass) => (p.price / p.days).toFixed(2);
/** Price for a custom number of days (checkout duration picker). */
export const priceForDays = (days: number) => Math.round(Math.max(minDays, Math.min(maxDays, days)) * pricePerExtraDay + 6);
