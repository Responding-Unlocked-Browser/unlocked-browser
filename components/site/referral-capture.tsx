"use client";

// Remembers ?ref=CODE from a shared link so checkout can pre-fill it.
import { useEffect } from "react";
import { rememberReferral } from "@/lib/referral";

export default function ReferralCapture() {
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("ref");
    if (code) rememberReferral(code);
  }, []);
  return null;
}
