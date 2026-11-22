"use client";

import { WarpCarousel, WARP_CAROUSEL_CARDS, type WarpCard } from "@/components/ui/warp-carousel";

const [blue, violet, amber, crimson] = WARP_CAROUSEL_CARDS;

const CARDS: WarpCard[] = [
  { ...blue, title: "Key to\ndesktop", value: "45", unit: "s", footer: "Plug in, click Connect", labels: ["Plug in", "Windows"] },
  { ...violet, title: "Uptime\nguaranteed", value: "99.9", unit: "%", footer: "Your PC is always on", labels: ["SLA", "on", "up"] },
  { ...amber, title: "Streaming\nlatency", value: "18", unit: "ms", footer: "Feels like it's local" },
  { ...crimson, title: "Copies of\nyour key", value: "1", footer: "Paired to one computer" },
];

export default function StatsSection() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-14" aria-labelledby="stats-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">By the numbers</p>
          <h2 id="stats-heading" className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            A real Windows PC, minus the PC.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Windows 11 Pro on fast cloud hardware, unlocked by a key only you can use.
          </p>
        </div>
        <div className="mt-12 h-[480px] overflow-hidden rounded-3xl border border-border sm:h-[560px]">
          <WarpCarousel cards={CARDS} ariaLabel="SuperVM stats" style={{ aspectRatio: "auto" }} />
        </div>
      </div>
    </section>
  );
}
