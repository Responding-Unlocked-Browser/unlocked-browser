import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — Responding Unlocked Browser" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="relative flex-1 bg-[#060E22] text-white">{children}</div>;
}
