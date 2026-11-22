"use client";

import Link from "next/link";
import { GlassFold } from "@/components/ui/glass-fold";
import { shippingDays, site } from "@/lib/site";

export default function CtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#06081e] text-white">
      <GlassFold className="absolute inset-0 -z-10" speed={0.4} noise={0.12} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06081e]/80 via-transparent to-[#06081e]/40" />
      <div className="mx-auto flex min-h-[560px] max-w-5xl flex-col items-center justify-center gap-6 px-6 py-24 text-center">
        <p className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] backdrop-blur-md">
          Ships in {shippingDays}
        </p>
        <h2 className="text-balance text-5xl font-semibold tracking-tight sm:text-7xl">
          Plug in. Windows opens.
        </h2>
        <p className="max-w-xl text-balance text-base text-white/70 sm:text-lg">{site.description}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full bg-white px-7 py-3.5 text-base font-semibold text-black transition-transform hover:scale-[1.03] active:scale-95"
          >
            Get your key
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-base font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
