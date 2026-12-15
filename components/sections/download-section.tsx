"use client";

// Landing "Download the app" section. Files are self-hosted under /public/downloads (see lib/site.ts).
// The visitor's own OS is highlighted once we can read the user agent.

import { useEffect, useState } from "react";
import { OsLogo } from "@/components/site/os-logos";
import { appVersions, downloads } from "@/lib/site";
import { cn } from "@/lib/utils";

type Os = "mac" | "windows";

const APPS: { os: Os; name: string; file: string; note: string }[] = [
  { os: "mac", name: "Mac", file: "macOS 13 or later · Apple silicon and Intel", note: "Open the download and drag the app to Applications." },
  {
    os: "windows",
    name: "Windows",
    file: "Windows 10 or 11 · 64-bit",
    note: "Unzip the download and open the app. If Windows says it protected your PC, click More info, then Run anyway.",
  },
];

export default function DownloadSection() {
  const [os, setOs] = useState<Os | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setOs(/Win/.test(navigator.userAgent) ? "windows" : /Mac/.test(navigator.userAgent) ? "mac" : null), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="download" className="scroll-mt-20 bg-brand-ice px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-brand-blue">Download</p>
        <h2 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          Get the app.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-navy/70">
          Free to download. Open it, sign in with the account you bought with, and click Connect.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {APPS.map(({ os: id, name, file, note }) => {
            const Icon = OsLogo[id];
            const mine = os === id;
            return (
              <div
                key={id}
                className={cn(
                  "flex flex-col gap-6 rounded-3xl border bg-white p-7 sm:p-8",
                  mine ? "border-brand-blue shadow-sm" : "border-brand-navy/10",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand-ice">
                    <Icon className="size-7 text-brand-navy" />
                  </span>
                  {mine && <span className="rounded-full bg-brand-butter px-3 py-1 text-xs font-semibold">Your computer</span>}
                </div>
                <div>
                  <p className="text-2xl font-semibold">For {name}</p>
                  <p className="mt-1 text-brand-navy/60">
                    {file} · version {appVersions[id]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">{note}</p>
                </div>
                <a
                  href={downloads[id]}
                  download
                  className={cn(
                    "mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                    mine || os === null ? "bg-brand-yellow text-brand-navy hover:bg-brand-amber" : "bg-brand-navy text-white hover:bg-brand-blue",
                  )}
                >
                  <Icon className="size-4" /> Download for {name}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
