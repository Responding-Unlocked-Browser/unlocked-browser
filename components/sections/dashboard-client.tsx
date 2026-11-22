"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import {
  AppWindow,
  Box,
  CalendarClock,
  Check,
  CircleHelp,
  Clapperboard,
  FileSpreadsheet,
  FolderOpen,
  Gamepad2,
  GraduationCap,
  History,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Lock,
  LockKeyhole,
  MonitorPlay,
  Package,
  PenTool,
  Power,
  Settings2,
  ShieldCheck,
  Sigma,
  Truck,
  Usb,
} from "lucide-react";

import LiquidGlassExpandableSidebar, {
  type GlassNavGroup,
  type GlassNavItem,
} from "@/components/ui/liquid-glass-expandable-sidebar";
import { ProgressiveFluxLoader } from "@/components/ui/progressive-flux-loader";
import { GlassFold } from "@/components/ui/glass-fold";
import { SuperKey } from "@/components/brand/super-key";
import { LogoMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";
import { apps, shippingDays, site } from "@/lib/site";

type Purchase = { label: string; days: number } | null;
type KeyStage = "ordered" | "shipped" | "delivered" | "paired";
type AppName = (typeof apps)[number]["name"];

const KEY_ID = "RUB-4F2A-91C7";
const COMPUTER = "MacBook Air · this laptop";

const PHASES = [
  { at: 0, label: "detecting your Key" },
  { at: 20, label: "checking passkey" },
  { at: 42, label: "verifying pairing" },
  { at: 64, label: "opening Windows 10" },
  { at: 100, label: "you're in" },
];

const APP_ICONS: Record<AppName, ReactNode> = {
  Canvas: <GraduationCap />,
  "LockDown Browser": <LockKeyhole />,
  Minecraft: <Gamepad2 />,
  Photoshop: <ImageIcon />,
  "Premiere Pro": <Clapperboard />,
  Illustrator: <PenTool />,
  "Microsoft Office": <FileSpreadsheet />,
  SolidWorks: <Box />,
  MATLAB: <Sigma />,
};

const groups: GlassNavGroup[] = [
  {
    label: "Console",
    items: [
      { id: "overview", href: "#overview", label: "Overview", icon: <LayoutDashboard /> },
      { id: "key", href: "#key", label: "My Key", icon: <KeyRound /> },
      { id: "connect", href: "#connect", label: "Connect", icon: <Power /> },
      { id: "apps", href: "#apps", label: "Apps", icon: <AppWindow /> },
      { id: "passes", href: "#passes", label: "Your days", icon: <CalendarClock /> },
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

/** Navy glass for the sidebar, in palette. */
const SIDEBAR_THEME = {
  "--gn-card": "#0A1633",
  "--gn-ink": "#FFFFFF",
  "--gn-accent-ink": "#0A1633",
  "--gn-ring": "#6C95FF",
  "--gn-line": "rgba(255, 255, 255, 0.12)",
  "--gn-selection": "rgba(108, 149, 255, 0.22)",
  "--gn-edge-light": "#BFD0FF",
  "--gn-shadow": "#060E22",
} as CSSProperties;

const sessions = [
  { when: "Today, 9:14 AM", length: "2h 41m", what: "Photoshop · Canvas" },
  { when: "Yesterday, 7:02 PM", length: "1h 12m", what: "Minecraft" },
  { when: "Mon, 10:30 AM", length: "4h 05m", what: "SolidWorks · MATLAB" },
  { when: "Sun, 3:48 PM", length: "38m", what: "Microsoft Office" },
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
        "scroll-mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-white shadow-[0_20px_60px_-30px_rgba(6,14,34,0.9)] backdrop-blur-xl sm:p-6",
        className,
      )}
    >
      {children}
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold text-white/50">{children}</p>;
}

const yellowPill =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow font-semibold text-brand-navy transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky";
const ghostPill =
  "inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky";

export default function DashboardClient({ purchase }: { purchase: Purchase }) {
  // Demo account when nobody just checked out: 2 weeks bought, 5 days left.
  const totalDays = purchase?.days ?? 14;
  const passLabel = purchase ? `${purchase.label} of Windows` : "2 weeks of Windows";
  const remaining = purchase ? totalDays : 5;

  const [stage, setStage] = useState<KeyStage>(purchase ? "shipped" : "paired");
  const [pluggedIn, setPluggedIn] = useState(!purchase);
  const [locked, setLocked] = useState(false);
  const [confirmLock, setConfirmLock] = useState(false);
  const [connection, setConnection] = useState<"idle" | "connecting" | "connected">("idle");
  const [progress, setProgress] = useState(0);
  const [openApp, setOpenApp] = useState<AppName | null>(null);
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
  const connected = connection === "connected";
  const canConnect = paired && pluggedIn && !locked && connection === "idle";
  const keyLive = paired && pluggedIn && !locked;
  const stageIndex = STAGES.findIndex((s) => s.id === stage);
  const daysPct = Math.round((remaining / totalDays) * 100);

  const connect = () => {
    if (!canConnect) return;
    setProgress(0);
    setConnection("connecting");
  };
  const disconnect = () => {
    setConnection("idle");
    setProgress(0);
    setOpenApp(null);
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

  const keyStatus = locked
    ? "Locked"
    : paired
      ? pluggedIn
        ? "Plugged in"
        : "Paired"
      : STAGES[stageIndex].label;

  const keyDetail = locked
    ? "Locked for good. Your remaining days move to a replacement."
    : paired
      ? `Paired to ${COMPUTER}`
      : stage === "delivered"
        ? "It's here. Plug it in once to pair it with this laptop. That's the whole setup."
        : stage === "shipped"
          ? `On its way. Arrives in ${shippingDays}. Check the envelope, not the recycling.`
          : "Order received. We're loading your days onto a fresh Key.";

  const connectHint = locked
    ? "This Key is locked. Order a replacement. Your days come with it."
    : !paired
      ? "Your Key needs to arrive and pair with this laptop first."
      : !pluggedIn
        ? "Plug your Key into this laptop. Any USB port. It'll take it from there."
        : "Your Key is plugged in. Hit Connect. That's the whole tutorial.";

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* background: palette glass folds + soft yellow highlight */}
      <div aria-hidden className="pointer-events-none fixed inset-0 opacity-45">
        <GlassFold color1="#1F4FE0" color2="#060E22" color3="#6C95FF" speed={0.25} noise={0.1} className="absolute inset-0" />
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#060E22]/30 via-[#060E22]/70 to-[#060E22]" />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{ background: "radial-gradient(40% 32% at 88% 0%, rgba(255,212,59,0.14), transparent 70%)" }}
      />

      <div className="relative flex gap-4 p-3 sm:gap-6 sm:p-6">
        <aside className="sticky top-3 h-fit shrink-0 sm:top-6" style={{ ["--gn-sidebar-inset" as string]: "48px" }}>
          <LiquidGlassExpandableSidebar
            groups={groups}
            brand={site.shortName}
            brandDetail="Your Key & your window"
            brandIcon={<LogoMark />}
            account={{ id: "settings", name: "You", detail: passLabel, initials: "YO", href: "#settings" }}
            activeId={activeId}
            onNavigate={onNavigate}
            expanded={expanded}
            onExpandedChange={setUserExpanded}
            accent="#FFD43B"
            style={SIDEBAR_THEME}
            glass={{ blur: 6, edge: 0.85, distortion: 20, tint: "#0A1633" }}
          />
        </aside>

        <main className="min-w-0 flex-1 space-y-4 pb-16 sm:space-y-6">
          {/* header */}
          <header id="overview" className="flex scroll-mt-6 flex-wrap items-end justify-between gap-4 pt-1">
            <div>
              <p className="text-sm text-white/55">Welcome back</p>
              <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Your <span className="text-brand-yellow">Key</span>. Your PC. Your window.
              </h1>
            </div>
            <Link href="/pricing" className={ghostPill}>
              Add days
            </Link>
          </header>

          {purchase && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10 p-4 text-sm text-brand-butter"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-brand-yellow" />
              <p>
                <strong className="text-white">Payment done: {purchase.days} days added.</strong> Your Key ships
                free and arrives in {shippingDays}. Plug it in once when it lands: a window opens on your desktop with
                the PC inside. The clock starts at pairing, not at checkout.
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {/* YOUR KEY: the centrepiece */}
            <Card id="key" className="lg:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Label>Your Key</Label>
                  <p className="mt-1 font-mono text-lg font-semibold tracking-wide">{KEY_ID}</p>
                  <p className="mt-0.5 text-sm text-white/65">{keyDetail}</p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                    locked
                      ? "bg-white/10 text-white/60"
                      : keyLive
                        ? "bg-brand-yellow text-brand-navy"
                        : "bg-brand-sky/15 text-brand-sky",
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", keyLive ? "bg-brand-navy" : "bg-current")} aria-hidden />
                  {keyStatus}
                </span>
              </div>

              <div className="relative mt-4 grid place-items-center overflow-hidden rounded-2xl px-6 py-8 sm:px-12">
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(55% 60% at 50% 45%, rgba(31,79,224,0.45), transparent 75%), radial-gradient(30% 30% at 70% 60%, rgba(255,212,59,0.10), transparent 70%)",
                  }}
                />
                <div className={cn("relative w-full max-w-md transition-opacity", locked && "opacity-40")}>
                  <SuperKey float={!locked} live={keyLive} keyId={KEY_ID} shadow={false} title={`Key ${KEY_ID}`} />
                </div>
              </div>

              {/* tracker */}
              <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Key status">
                {STAGES.map((s, i) => {
                  const done = i <= stageIndex;
                  const current = i === stageIndex;
                  return (
                    <li key={s.id} className="flex flex-col gap-2" aria-current={current ? "step" : undefined}>
                      <div className={cn("h-1.5 rounded-full", done ? "bg-brand-yellow" : "bg-white/10")} />
                      <span
                        className={cn(
                          "flex items-center gap-1.5 text-xs sm:text-sm",
                          current ? "font-semibold text-brand-yellow" : done ? "text-white" : "text-white/40",
                        )}
                      >
                        {s.icon}
                        <span className="truncate">{s.label}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-wrap gap-2">
                {!paired && !locked && (
                  <button type="button" onClick={advance} className={ghostPill}>
                    {stage === "delivered" ? "Simulate plugging in & pairing" : "Simulate next delivery step"}
                  </button>
                )}
                {paired && !locked && (
                  <button
                    type="button"
                    onClick={() => {
                      if (pluggedIn) disconnect();
                      setPluggedIn((v) => !v);
                    }}
                    className={cn(ghostPill, pluggedIn && "border-brand-sky/40 bg-brand-sky/10")}
                  >
                    <Usb className="size-4" />
                    {pluggedIn ? "Plugged in · simulate unplug" : "Not plugged in · simulate plug in"}
                  </button>
                )}
                {!locked && !confirmLock && (
                  <button type="button" onClick={() => setConfirmLock(true)} className={ghostPill}>
                    <Lock className="size-4" /> Lock Key
                  </button>
                )}
              </div>

              {confirmLock && !locked && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10 p-4 text-sm text-brand-butter">
                  <p className="max-w-lg">
                    Lost your Key? Locking it turns it off for good, so nobody can use it. Your remaining days move to a
                    free replacement.
                  </p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setConfirmLock(false)} className="rounded-full px-3 py-1.5 text-white hover:bg-white/10">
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
                      className={cn(yellowPill, "px-4 py-1.5 text-sm")}
                    >
                      <Lock className="size-4" /> Lock it
                    </button>
                  </div>
                </div>
              )}
              {locked && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                  <p className="text-white/75">Key {KEY_ID} is locked. Get a replacement to keep using your days.</p>
                  <Link href="/pricing" className={cn(yellowPill, "px-4 py-1.5 text-sm")}>
                    Get a new Key
                  </Link>
                </div>
              )}

              <ul className="mt-6 grid gap-2 border-t border-white/10 pt-5 sm:grid-cols-2">
                {site.keyFacts.map((fact) => (
                  <li key={fact} className="flex items-center gap-2 text-sm text-white/70">
                    <ShieldCheck className="size-4 shrink-0 text-brand-yellow" /> {fact}
                  </li>
                ))}
              </ul>
            </Card>

            {/* membership */}
            <Card id="passes" className="flex flex-col">
              <Label>Your days</Label>
              <p className="mt-1 text-sm text-white/65">{passLabel}</p>
              <p className="mt-5 text-6xl font-semibold tracking-tight">
                {remaining}
                <span className="text-lg font-normal text-white/50"> / {totalDays} days</span>
              </p>
              <div
                className="mt-4 h-3 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-label="Membership days remaining"
                aria-valuemin={0}
                aria-valuemax={totalDays}
                aria-valuenow={remaining}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-amber to-brand-yellow shadow-[0_0_16px_rgba(255,212,59,0.5)]"
                  style={{ width: `${daysPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-white/50">{daysPct}% of your days left</p>
              <p className="mt-5 text-sm text-white/65">
                Need more time? Add days. The deadline won&apos;t add itself.
              </p>
              <div className="mt-auto pt-5">
                <Link href="/pricing" className={cn(yellowPill, "w-full px-5 py-3 text-sm")}>
                  Add days
                </Link>
              </div>
            </Card>
          </div>

          {/* connect + apps */}
          <Card id="connect">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Label>One-click connect</Label>
                <h2 className="mt-1 text-xl font-semibold">{site.specs.os} · In a window</h2>
                <p className="mt-1 text-sm text-white/60">
                  {site.specs.cpu} · {site.specs.ram} · {site.specs.storage} · {site.specs.gpu}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  connected ? "bg-brand-yellow text-brand-navy" : "bg-white/10 text-white/70",
                )}
              >
                {connected ? "Connected" : connection === "connecting" ? "Connecting…" : canConnect ? "Ready" : "Waiting for Key"}
              </span>
            </div>

            <div className="mt-6">
              {connection === "idle" && (
                <div className="flex flex-col items-center gap-4 py-6 text-center">
                  <button
                    type="button"
                    onClick={connect}
                    disabled={!canConnect}
                    className={cn(
                      yellowPill,
                      "px-10 py-4 text-base shadow-[0_12px_40px_-12px_rgba(255,212,59,0.75)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-brand-yellow",
                    )}
                  >
                    <Power className="size-5" /> Connect
                  </button>
                  <p className="text-sm text-white/60">{connectHint}</p>
                </div>
              )}

              {connection === "connecting" && (
                <div className="py-4" style={{ ["--flux-from" as string]: "#1F4FE0", ["--flux-to" as string]: "#FFD43B" }}>
                  <ProgressiveFluxLoader
                    value={progress}
                    phases={PHASES}
                    textClassName="text-white/85"
                    barClassName="bg-white/10"
                    onComplete={() => window.setTimeout(() => setConnection("connected"), 600)}
                  />
                </div>
              )}

              {connected && (
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  {/* mock Windows desktop */}
                  <div className="relative aspect-[16/9] bg-[radial-gradient(120%_90%_at_30%_20%,#6C95FF_0%,#1F4FE0_45%,#0A1633_100%)]">
                    <div className="absolute left-4 top-4 grid gap-3 text-[10px] text-white/90">
                      {apps.slice(0, 4).map((app) => (
                        <div key={app.name} className="flex w-14 flex-col items-center gap-1 text-center">
                          <span className="grid size-8 place-items-center rounded-md bg-white/20 backdrop-blur [&_svg]:size-4">
                            {APP_ICONS[app.name]}
                          </span>
                          <span className="line-clamp-2">{app.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="absolute inset-0 grid place-items-center p-6">
                      {openApp ? (
                        <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/20 bg-[#0A1633]/80 text-white shadow-2xl backdrop-blur-md">
                          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-xs">
                            <span className="flex items-center gap-2 [&_svg]:size-3.5">
                              {APP_ICONS[openApp]} {openApp}
                            </span>
                            <button type="button" onClick={() => setOpenApp(null)} className="rounded px-1.5 text-white/60 hover:bg-white/10 hover:text-white" aria-label={`Close ${openApp}`}>
                              ×
                            </button>
                          </div>
                          <div className="px-4 py-6 text-center">
                            <p className="text-sm font-semibold">{openApp} is open</p>
                            <p className="mt-1 text-xs text-white/65">
                              {apps.find((a) => a.name === openApp)?.blurb}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-[#0A1633]/45 px-5 py-3 text-center text-white backdrop-blur-md">
                          <MonitorPlay className="mx-auto mb-1 size-6 text-brand-yellow" />
                          <p className="text-sm font-semibold">Windows is live</p>
                          <p className="text-xs text-white/70">A window on this laptop</p>
                        </div>
                      )}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center gap-2 bg-[#0A1633]/50 backdrop-blur-md">
                      {Array.from({ length: 6 }, (_, i) => (
                        <span key={i} className={cn("size-5 rounded", i === 0 ? "bg-brand-yellow" : "bg-white/35")} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 bg-white/5 px-4 py-3 text-sm">
                    <span className="text-white/70">Session started just now</span>
                    <button type="button" onClick={disconnect} className={cn(ghostPill, "py-1.5")}>
                      Disconnect
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* your apps */}
            <div id="apps" className="mt-6 scroll-mt-6 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Label>Your apps</Label>
                <p className="text-xs text-white/50">{connected ? "Tap to open in Windows" : "Connect to launch"}</p>
              </div>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-9">
                {apps.map((app) => (
                  <li key={app.name}>
                    <button
                      type="button"
                      disabled={!connected}
                      onClick={() => setOpenApp(app.name)}
                      title={connected ? `Open ${app.name}` : "Connect first"}
                      className={cn(
                        "flex w-full flex-col items-center gap-2 rounded-2xl border p-3 text-center text-xs transition-colors focus-visible:outline-2 focus-visible:outline-brand-sky",
                        connected
                          ? openApp === app.name
                            ? "border-brand-yellow/60 bg-brand-yellow/10 text-white"
                            : "border-white/10 bg-white/[0.06] text-white hover:border-brand-yellow/40 hover:bg-white/10"
                          : "cursor-not-allowed border-white/5 bg-white/[0.02] text-white/40",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-10 place-items-center rounded-xl [&_svg]:size-5",
                          connected ? "bg-brand-blue text-brand-yellow" : "bg-white/5 text-white/40",
                        )}
                      >
                        {APP_ICONS[app.name]}
                      </span>
                      <span className="line-clamp-2 leading-tight">{app.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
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
                      <p className="truncate text-white/50">{s.what}</p>
                    </div>
                    <span className="shrink-0 font-mono text-white/70">{s.length}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* files */}
            <Card id="files">
              <Label>Storage</Label>
              <p className="mt-2 text-2xl font-semibold">
                61 GB <span className="text-base font-normal text-white/50">of {site.specs.storage}</span>
              </p>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[24%] rounded-full bg-gradient-to-r from-brand-blue to-brand-sky" />
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li className="flex justify-between"><span>Coursework</span><span className="font-mono">18 GB</span></li>
                <li className="flex justify-between"><span>Apps</span><span className="font-mono">34 GB</span></li>
                <li className="flex justify-between"><span>Downloads</span><span className="font-mono">9 GB</span></li>
              </ul>
            </Card>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <Card id="settings">
              <Label>Settings</Label>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex justify-between gap-3"><span className="text-white/60">Email</span><span>you@school.edu</span></li>
                <li className="flex justify-between gap-3"><span className="text-white/60">Key password</span><span>Set on first plug-in</span></li>
                <li className="flex justify-between gap-3"><span className="text-white/60">Paired laptop</span><span>{paired ? COMPUTER : "Not paired yet"}</span></li>
              </ul>
            </Card>
            <Card id="help">
              <Label>Help</Label>
              <p className="mt-3 text-sm text-white/70">
                Key not showing up? Try another USB port, then hit Connect again. Still stuck? Email{" "}
                <a href={`mailto:${site.email}`} className="text-brand-sky underline-offset-4 hover:underline">
                  {site.email}
                </a>
                . We answer fast, usually before the next deadline.
              </p>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
