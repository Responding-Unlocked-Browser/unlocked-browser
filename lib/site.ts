// Shared product facts. Every page/section reads from here — do not hardcode prices elsewhere.
export const site = {
  name: "SuperVM",
  tagline: "Windows on any laptop. Just plug in your key.",
  description:
    "SuperVM is a cloud Windows PC that unlocks with a USB passkey. Plug the SuperVM Key into any laptop — Mac, Chromebook, Linux or an old PC — and your Windows machine opens instantly for as many days as you've bought.",
  email: "hello@supervm.com",
  nav: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  howItWorks: [
    { step: 1, title: "Get your SuperVM Key", body: "A USB flash drive that acts as your passkey. Ships in 2–4 days." },
    { step: 2, title: "Buy days of access", body: "Pick a pass — 7, 30, 90 or 365 days. Top up any time." },
    { step: 3, title: "Plug in, Windows opens", body: "Insert the key on any laptop. Your cloud Windows PC streams in seconds." },
  ],
  specs: { cpu: "8 vCPU", ram: "16 GB RAM", storage: "256 GB NVMe", gpu: "GPU-accelerated", os: "Windows 11 Pro" },
} as const;

// The key is a one-time purchase; access is sold in day passes.
export const keyPrice = 19; // USD, SuperVM Key (USB passkey). Free with 90-day and 365-day passes.

export type Pass = {
  id: "week" | "month" | "quarter" | "year";
  name: string;
  days: number;
  price: number; // USD
  blurb: string;
  popular?: boolean;
  keyIncluded: boolean;
  features: string[];
};

export const passes: Pass[] = [
  { id: "week", name: "Week Pass", days: 7, price: 9, blurb: "Try it out or cover a short trip.", keyIncluded: false,
    features: ["7 days of access", "Full Windows 11 Pro", "256 GB cloud storage", "Unlimited sessions"] },
  { id: "month", name: "Month Pass", days: 30, price: 29, blurb: "Best for everyday Windows apps.", popular: true, keyIncluded: false,
    features: ["30 days of access", "GPU-accelerated desktop", "256 GB cloud storage", "Priority support"] },
  { id: "quarter", name: "Quarter Pass", days: 90, price: 69, blurb: "A full semester or project.", keyIncluded: true,
    features: ["90 days of access", "SuperVM Key included", "512 GB cloud storage", "Snapshots & backups"] },
  { id: "year", name: "Year Pass", days: 365, price: 199, blurb: "Lowest cost per day.", keyIncluded: true,
    features: ["365 days of access", "SuperVM Key included", "1 TB cloud storage", "Snapshots & backups"] },
];

export const getPass = (id?: string | null) => passes.find((p) => p.id === id) ?? passes[1];
export const pricePerDay = (p: Pass) => (p.price / p.days).toFixed(2);
