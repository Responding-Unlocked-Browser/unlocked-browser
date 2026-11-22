import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import CustomerStoriesSection from "@/components/sections/customer-stories-section";
import { shippingDays } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — SuperVM",
  description: "Choose how many days of Windows you need. Your SuperVM Key ships free.",
};

const faqs = [
  {
    q: "What is the SuperVM Key?",
    a: "A USB flash drive holding a unique, hashed passkey encrypted with your own password. Every purchase ships a new key loaded with the days you bought — the key and shipping are included in the price.",
  },
  {
    q: "Why does the key pair to one computer?",
    a: "The first time you plug it in and set your password, the key binds to that computer. From then on it only unlocks your Windows PC from there, so a borrowed or stolen key is useless anywhere else.",
  },
  {
    q: "Can the key be copied or shared?",
    a: "No. The passkey is hashed and encrypted with your personal password, and it's tied to one computer. Copying the drive's files doesn't copy the key, and nobody else can use it.",
  },
  {
    q: "What if I lose my key?",
    a: "Lock it remotely from your dashboard in one click. Your files stay safe in the cloud, and you can buy more days to get a new key shipped.",
  },
  {
    q: "What happens when my days run out?",
    a: `Your key stops unlocking the VM, but your files are kept for 30 days. Buy more days and a new SuperVM Key ships in ${shippingDays}, ready to pick up where you left off.`,
  },
  {
    q: "Which computers work?",
    a: "Any Mac, Chromebook, Linux or Windows computer with a USB port (USB-C adapters are fine) and a steady internet connection — 15 Mbps for everyday apps, 50 Mbps for video or games.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <CustomerStoriesSection />
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h2 className="mb-8 text-center text-3xl font-medium tracking-tight sm:text-4xl">Questions, answered</h2>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-xl text-muted-foreground transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
