"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import {
  CalendarClock,
  Check,
  CircleHelp,
  FolderOpen,
  History,
  KeyRound,
  LayoutDashboard,
  Lock,
  MonitorPlay,
  Package,
  Power,
  Settings2,
  ShieldCheck,
  Truck,
  Usb,
} from "lucide-react";

import LiquidGlassExpandableSidebar, {
  type GlassNavGroup,
  type GlassNavItem,
} from "@/components/ui/liquid-glass-expandable-sidebar";
import { ProgressiveFluxLoader } from "@/components/ui/progressive-flux-loader";
import { GlassFold } from "@/components/ui/glass-fold";
import { LogoMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";
import { getPass, shippingDays, site } from "@/lib/site";

type Purchase = { label: string; days: number } | null;
type KeyStage = "ordered" | "shipped" | "delivered" | "paired";

const KEY_ID = "SVM-4F2A-91C7";
const COMPUTER = "MacBook Air · this computer";

const PHASES = [
  { at: 0, label: "detecting key" },
  { at: 20, label: "verifying passkey" },
  { at: 42, label: "checking pairing" },
  { at: 64, label: "booting Windows 11" },
  { at: 100, label: "connected" },
];

const groups: GlassNavGroup[] = [
  {
    label: "Console",
    items: [
      { id: "overview", href: "#overview", label: "Overview", icon: <LayoutDashboard /> },
      { id: "key", href: "#key", label: "My Key", icon: <KeyRound /> },
      { id: "passes", href: "#passes", label: "Passes", icon: <CalendarClock /> },
      { id: "sessions", href: "#sessions", label: "Sessions", icon: <History /> },
      { id: "files", href: "#files", label: "Files", icon: <FolderOpen /> },
    ],
  },
  {
    label: "Account",
    items: [
      { id: "settings", href: "#settings", label: "Settings", icon: <Settings2 /> },
      { id: "help", href: "#help", label: "Help", icon: <CircleHelp /> },
    ],
  },
];

const sessions = [
  { when: "Today, 9:14 AM", length: "2h 41m", device: COMPUTER },
  { when: "Yesterday, 7:02 PM", length: "1h 12m", device: COMPUTER },
  { when: "Mon, 10:30 AM", length: "4h 05m", device: COMPUTER },
  { when: "Sun, 3:48 PM", length: "38m", device: COMPUTER },
];

const STAGES: { id: KeyStage; label: string; icon: ReactNode }[] = [
  { id: "ordered", label: "Ordered", icon: <Package className="size-4" /> },
  { id: "shipped", label: "Shipped", icon: <Truck className="size-4" /> },
  { id: "delivered", label: "Delivered", icon: <Usb className="size-4" /> },
  { id: "paired", label: "Paired", icon: <ShieldCheck className="size-4" /> },
];

/* narrow-screen detection without setState-in-effect */
const NARROW = "(max-width: 767px)";
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getNarrow = () => window.matchMedia(NARROW).matches;
const getNarrowServer = () => false;

function Card({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-6",
        className,
      )}
    >
      {children}
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/50">{children}</p>;
}

export default function DashboardClient({ purchase }: { purchase: Purchase }) {
  const defaultPass = getPass("month");
  const totalDays = purchase?.days ?? defaultPass.days;
  const passLabel = purchase?.label ?? `${defaultPass.name} pass`;

  const [stage, setStage] = useState<KeyStage>(purchase ? "shipped" : "paired");
  const remaining = purchase ? totalDays : Math.max(1, totalDays - 5);
  const [pluggedIn, setPluggedIn] = useState(!purchase);
  const [locked, setLocked] = useState(false);
  const [confirmLock, setConfirmLock] = useState(false);
  const [connection, setConnection] = useState<"idle" | "connecting" | "connected">("idle");
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("overview");
  const [userExpanded, setUserExpanded] = useState<boolean | null>(null);
  const narrow = useSyncExternalStore(subscribeNarrow, getNarrow, getNarrowServer);
  const expanded = userExpanded ?? !narrow;

  // drive the connect progress
  useEffect(() => {
    if (connection !== "connecting") return;
    const id = window.setInterval(() => {
      setProgress((p) => Math.min(100, p + 2.5));
    }, 120);
    return () => window.clearInterval(id);
  }, [connection]);

  const paired = stage === "paired";
  const canConnect = paired && pluggedIn && !locked && connection === "idle";
  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  const connect = () => {
    if (!canConnect) return;
    setProgress(0);
    setConnection("connecting");
  };
  const disconnect = () => {
    setConnection("idle");
    setProgress(0);
  };
  const advance = () => {
    const next = STAGES[Math.min(STAGES.length - 1, stageIndex + 1)].id;
    setStage(next);
    if (next === "paired") setPluggedIn(true);
  };
  const onNavigate = (item: GlassNavItem, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setActiveId(item.id);
    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const connectHint = locked
    ? "This key is locked. Order a replacement to reconnect."
    : !paired
      ? "Your key needs to arrive and pair with this computer first."
      : !pluggedIn
        ? "Plug your SuperVM Key into this computer to connect."
        : "Your key is paired and ready.";

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 opacity-40">
        <GlassFold speed={0.25} noise={0.1} className="absolute inset-0" />
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#05060f]/40 via-[#05060f]/70 to-[#05060f]" />

      <div className="relative flex gap-4 p-3 sm:gap-6 sm:p-6">
        <aside className="sticky top-3 h-fit shrink-0 sm:top-6" style={{ ["--gn-sidebar-inset" as string]: "48px" }}>
          <LiquidGlassExpandableSidebar
            groups={groups}
            brand={site.name}
            brandDetail="Cloud Windows console"
            brandIcon={<LogoMark className="size-6" />}
            account={{ id: "settings", name: "You", detail: passLabel, initials: "YO", href: "#settings" }}
            activeId={activeId}
            onNavigate={onNavigate}
            expanded={expanded}
            onExpandedChange={setUserExpanded}
            glass={{ blur: 6, edge: 0.85, distortion: 20 }}
          />
        </aside>

        <main className="min-w-0 flex-1 space-y-4 pb-16 sm:space-y-6">
          {/* header */}
          <header id="overview" className="flex scroll-mt-6 flex-wrap items-end justify-between gap-4 pt-1 text-white">
            <div>
              <p className="text-sm text-white/50">Good to see you</p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your Windows PC</h1>
            </div>
            <Link
              href="/pricing"
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Top up days
            </Link>
          </header>

          {purchase && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-100"
            >
              <Check className="mt-0.5 size-4 shrink-0" />
              <p>
                <strong>Payment received — {purchase.days} days added.</strong> Your SuperVM Key is on its way and
                ships in {shippingDays}. Plug it in once when it arrives to pair it with this computer.
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {/* connect */}
            <Card className="lg:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Label>One-click connect</Label>
                  <h2 className="mt-1 text-xl font-semibold">Windows 11 Pro · Cloud PC</h2>
                  <p className="mt-1 text-sm text-white/60">
                    {site.specs.cpu} · {site.specs.ram} · {site.specs.storage} · {site.specs.gpu}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium",
                    connection === "connected" ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-white/70",
                  )}
                >
                  {connection === "connected" ? "Connected" : connection === "connecting" ? "Connecting…" : "Ready"}
                </span>
              </div>

              <div className="mt-6">
                {connection === "idle" && (
                  <div className="flex flex-col items-center gap-4 py-6 text-center">
                    <button
                      type="button"
                      onClick={connect}
                      disabled={!canConnect}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-sky-400 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_40px_-10px_rgba(56,140,255,0.9)] transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                    >
                      <Power className="size-5" /> Connect to Windows
                    </button>
                    <p className="text-sm text-white/60">{connectHint}</p>
                  </div>
                )}

                {connection === "connecting" && (
                  <div className="py-4" style={{ ["--flux-from" as string]: "#2f7bff", ["--flux-to" as string]: "#7ee0ff" }}>
                    <ProgressiveFluxLoader
                      value={progress}
                      phases={PHASES}
                      textClassName="text-white/80"
                      barClassName="bg-white/10"
                      onComplete={() => window.setTimeout(() => setConnection("connected"), 600)}
                    />
                  </div>
                )}

                {connection === "connected" && (
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    {/* mock Windows desktop */}
                    <div className="relative aspect-[16/9] bg-[radial-gradient(120%_90%_at_30%_20%,#4aa3ff_0%,#1b4fd8_45%,#0a1f6b_100%)]">
                      <div className="absolute left-4 top-4 grid gap-3 text-[10px] text-white/90">
                        {["This PC", "Recycle Bin", "Excel", "Visual Studio"].map((name) => (
                          <div key={name} className="flex w-14 flex-col items-center gap-1 text-center">
                            <span className="size-8 rounded-md bg-white/25 backdrop-blur" />
                            {name}
                          </div>
                        ))}
                      </div>
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="rounded-2xl bg-black/30 px-5 py-3 text-center text-white backdrop-blur-md">
                          <MonitorPlay className="mx-auto mb-1 size-6" />
                          <p className="text-sm font-semibold">Windows desktop is live</p>
                          <p className="text-xs text-white/70">Streaming to {COMPUTER}</p>
                        </div>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center gap-2 bg-black/35 backdrop-blur-md">
                        {Array.from({ length: 6 }, (_, i) => (
                          <span key={i} className={cn("size-5 rounded", i === 0 ? "bg-sky-300/90" : "bg-white/40")} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 bg-white/5 px-4 py-3 text-sm">
                      <span className="text-white/70">Session started just now</span>
                      <button
                        type="button"
                        onClick={disconnect}
                        className="rounded-full border border-white/15 px-4 py-1.5 font-medium text-white transition-colors hover:bg-white/10"
                      >
                        Disconnect
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* days remaining */}
            <Card id="passes">
              <Label>Days remaining</Label>
              <p className="mt-2 text-5xl font-semibold tracking-tight">
                {remaining}
                <span className="text-lg font-normal text-white/50"> / {totalDays}</span>
              </p>
              <p className="mt-1 text-sm text-white/60">{passLabel}</p>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                  style={{ width: `${Math.round((remaining / totalDays) * 100)}%` }}
                />
              </div>
              <p className="mt-4 text-sm text-white/60">
                Need more time? Buying more days ships a new key loaded with them.
              </p>
              <Link
                href="/pricing"
                className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              >
                Top up days
              </Link>
            </Card>
          </div>

          {/* key */}
          <Card id="key">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-b from-zinc-200 to-zinc-400 text-zinc-900">
                  <Usb className="size-6" />
                </span>
                <div>
                  <Label>SuperVM Key</Label>
                  <p className="mt-1 font-mono text-lg font-semibold">{KEY_ID}</p>
                  <p className="text-sm text-white/60">
                    {locked
                      ? "Locked — this key can no longer connect."
                      : paired
                        ? `Paired to ${COMPUTER}`
                        : stage === "delivered"
                          ? "Delivered — plug it in to pair"
                          : `On its way · ships in ${shippingDays}`}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {paired && !locked && (
                  <button
                    type="button"
                    onClick={() => setPluggedIn((v) => !v)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      pluggedIn
                        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
                        : "border-white/15 text-white hover:bg-white/10",
                    )}
                  >
                    {pluggedIn ? "Plugged in · simulate unplug" : "Not plugged in · simulate plugging in"}
                  </button>
                )}
                {!paired && !locked && (
                  <button
                    type="button"
                    onClick={advance}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {stage === "delivered" ? "Simulate plugging in & pairing" : "Simulate delivery step"}
                  </button>
                )}
                {!locked && !confirmLock && (
                  <button
                    type="button"
                    onClick={() => setConfirmLock(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 px-4 py-2 text-sm font-medium text-red-300 transition-colors hover:bg-red-400/10"
                  >
                    <Lock className="size-4" /> Lock key
                  </button>
                )}
              </div>
            </div>

            {confirmLock && !locked && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-100">
                <p>Lost your key? Locking it disables it everywhere, permanently. Your remaining days move to a replacement.</p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setConfirmLock(false)} className="rounded-full px-3 py-1.5 hover:bg-white/10">
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLocked(true);
                      setConfirmLock(false);
                      setPluggedIn(false);
                      disconnect();
                    }}
                    className="rounded-full bg-red-500 px-4 py-1.5 font-semibold text-white"
                  >
                    Lock it
                  </button>
                </div>
              </div>
            )}
            {locked && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-white/70">Key {KEY_ID} is locked. Order a replacement to keep using your days.</p>
                <Link href="/pricing" className="rounded-full bg-white px-4 py-1.5 font-semibold text-black">
                  Order replacement
                </Link>
              </div>
            )}

            {/* tracker */}
            <ol className="mt-6 grid grid-cols-4 gap-2">
              {STAGES.map((s, i) => {
                const done = i <= stageIndex;
                return (
                  <li key={s.id} className="flex flex-col gap-2">
                    <div className={cn("h-1.5 rounded-full", done ? "bg-sky-400" : "bg-white/10")} />
                    <span className={cn("flex items-center gap-1.5 text-xs sm:text-sm", done ? "text-white" : "text-white/40")}>
                      {s.icon}
                      <span className="truncate">{s.label}</span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {site.keyFacts.map((fact) => (
                <li key={fact} className="flex items-center gap-2 text-sm text-white/70">
                  <ShieldCheck className="size-4 text-sky-300" /> {fact}
                </li>
              ))}
            </ul>
          </Card>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            {/* sessions */}
            <Card id="sessions">
              <Label>Recent sessions</Label>
              <ul className="mt-3 divide-y divide-white/10">
                {sessions.map((s) => (
                  <li key={s.when} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">{s.when}</p>
                      <p className="truncate text-white/50">{s.device}</p>
                    </div>
                    <span className="shrink-0 font-mono text-white/70">{s.length}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* files */}
            <Card id="files">
              <Label>Cloud storage</Label>
              <p className="mt-2 text-2xl font-semibold">
                61 GB <span className="text-base font-normal text-white/50">of {site.specs.storage}</span>
              </p>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[24%] rounded-full bg-gradient-to-r from-sky-400 to-blue-600" />
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li className="flex justify-between"><span>Documents</span><span className="font-mono">18 GB</span></li>
                <li className="flex justify-between"><span>Apps</span><span className="font-mono">34 GB</span></li>
                <li className="flex justify-between"><span>Downloads</span><span className="font-mono">9 GB</span></li>
              </ul>
            </Card>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <Card id="settings">
              <Label>Settings</Label>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex justify-between gap-3"><span className="text-white/60">Email</span><span>you@example.com</span></li>
                <li className="flex justify-between gap-3"><span className="text-white/60">Key password</span><span>Set on first plug-in</span></li>
                <li className="flex justify-between gap-3"><span className="text-white/60">Paired computer</span><span>{paired ? COMPUTER : "Not paired yet"}</span></li>
              </ul>
            </Card>
            <Card id="help">
              <Label>Help</Label>
              <p className="mt-3 text-sm text-white/70">
                Key not detected? Try another USB port, then reconnect. Still stuck? Email{" "}
                <a href={`mailto:${site.email}`} className="text-sky-300 underline-offset-4 hover:underline">
                  {site.email}
                </a>
                .
              </p>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
