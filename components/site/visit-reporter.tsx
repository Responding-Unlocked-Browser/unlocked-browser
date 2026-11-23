"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";

// Collects the pages seen in this tab and sends one summary to /api/visit (→ Discord) when the visitor
// leaves or hides the tab. Memory only: no cookies, no storage, nothing identifying.
export default function VisitReporter() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const visit = useRef<{ start: number; pages: string[]; referrer: string; utm: string; sent: number } | null>(null);

  useEffect(() => {
    if (!visit.current) {
      const q = new URLSearchParams(window.location.search);
      visit.current = {
        start: Date.now(),
        pages: [],
        referrer: document.referrer,
        utm: ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)).filter(Boolean).join(" / "),
        sent: 0,
      };
    }
    if (pathname.startsWith("/admin") || window.location.hostname.startsWith("admin.")) return;
    if (visit.current.pages.at(-1) !== pathname) visit.current.pages.push(pathname);
  }, [pathname]);

  const signedIn = useRef(false);
  useEffect(() => {
    signedIn.current = !!isSignedIn;
  }, [isSignedIn]);

  useEffect(() => {
    const send = () => {
      const v = visit.current;
      if (!v || v.pages.length <= v.sent) return; // nothing new since the last report
      const body = JSON.stringify({
        pages: v.pages,
        newPagesFrom: v.sent,
        seconds: Math.round((Date.now() - v.start) / 1000),
        referrer: v.referrer,
        utm: v.utm,
        signedIn: signedIn.current,
        width: window.innerWidth,
        lang: navigator.language,
      });
      v.sent = v.pages.length;
      navigator.sendBeacon?.("/api/visit", new Blob([body], { type: "application/json" }));
    };
    const onHide = () => document.visibilityState === "hidden" && send();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", send);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", send);
    };
  }, []);

  return null;
}
