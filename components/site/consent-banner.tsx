"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import posthog from "posthog-js";

// Cookie choice. Accept and Reject are equal (CNIL). The choice itself is stored by PostHog (strictly necessary).
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!posthog.__loaded || location.hostname.startsWith("admin.") || location.pathname.startsWith("/admin")) return;
    const t = setTimeout(() => setOpen(posthog.get_explicit_consent_status() === "pending"), 600);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;
  const choose = (accept: boolean) => {
    if (accept) posthog.opt_in_capturing();
    else posthog.opt_out_capturing();
    setOpen(false);
  };

  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-brand-navy/10 bg-white p-4 text-sm text-brand-navy shadow-lg sm:p-5">
      <p>
        We&apos;d like to use analytics cookies to see how the site is used. Without them we only count visits anonymously.{" "}
        <Link href="/privacy#cookies" className="text-brand-blue underline">
          Details
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose(false)} className="h-10 flex-1 rounded-full border border-brand-navy/20 font-semibold hover:border-brand-blue">
          Reject
        </button>
        <button type="button" onClick={() => choose(true)} className="h-10 flex-1 rounded-full bg-brand-navy font-semibold text-white hover:bg-brand-blue">
          Accept
        </button>
      </div>
    </div>
  );
}
