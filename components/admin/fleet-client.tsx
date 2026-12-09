"use client";

// Admin → Fleet. Session hosts (Vultr) and the Windows VMs on them, live.
// Data: /admin/fleet on the backend (relays the `fleet` function's status). Refreshes every 10 s.
import { useAuth } from "@clerk/nextjs";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

type VmStats = { cpu_pct?: number; rss_mb?: number; net_in_kbps?: number; net_out_kbps?: number };
type Host = {
  id: string;
  ip: string | null;
  status: "provisioning" | "ready";
  slots: number;
  used: number;
  created_at: string;
  ready_at: string | null;
  last_sync_at: string | null;
  empty_since: string | null;
  stats: {
    mem_total_mb?: number; mem_available_mb?: number; load1?: number; cpus?: number;
    net_in_kbps?: number; net_out_kbps?: number; vms?: Record<string, VmStats>;
  } | null;
  // Vultr's counters (bytes): today (UTC) and since the host was created.
  bandwidth: { today_in: number; today_out: number; total_in: number; total_out: number } | null;
  boot_deadline: string | null;
  delete_at: string | null;
  billed_until: string;
};
type Session = {
  name: string;
  status: string;
  host: string | null;
  email: string | null;
  created_at: string;
  last_seen_at: string | null;
  expires_at: string;
  size: string;
  layout: string | null;
  idle_kill_at: string;
  ends_at: string;
};
type Fleet = {
  now: string;
  hosts: Host[];
  sessions: Session[];
  config: { plan: string; region: string; slots: number; max_hosts: number; inactive_min: number; snapshot: string | null };
};

// ponytail: one plan in use; add the others here if FLEET_PLAN changes.
const HOURLY: Record<string, number> = { "vx1-g-16c-64g-960s": 0.61 };

const ms = (s: string | null) => (s ? Date.parse(s) : NaN);
function dur(msLeft: number) {
  if (!Number.isFinite(msLeft)) return "n/a";
  const neg = msLeft < 0;
  const s = Math.floor(Math.abs(msLeft) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const out = h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m ${String(s % 60).padStart(2, "0")}s`;
  return neg ? `-${out}` : out;
}
const gb = (mb?: number) => (mb === undefined ? "n/a" : `${(mb / 1024).toFixed(1)} GB`);
const mbps = (kbps?: number) => (kbps === undefined ? "n/a" : `${(kbps / 1000).toFixed(1)} Mb/s`);
const bytes = (b: number) => (b >= 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${(b / 1e6).toFixed(0)} MB`);

function Badge({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "hot" | "good" | "bad" }) {
  const c = { plain: "bg-[#EEF0F4] text-[#4A5468]", hot: "bg-brand-yellow text-brand-navy", good: "bg-[#DDF4E7] text-[#1a7a47]", bad: "bg-red-100 text-red-700" }[tone];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c}`}>{children}</span>;
}

function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const color = pct > 90 ? "bg-red-500" : pct > 70 ? "bg-[#E8A33D]" : "bg-brand-blue";
  return (
    <div className="min-w-28">
      <div className="h-1.5 w-full rounded-full bg-[#E6E9EF]">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs tabular-nums text-brand-navy/60">{label}</p>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
      <p className="text-sm text-brand-navy/60">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-brand-navy/50">{sub}</p>}
    </div>
  );
}

/** What happens next to this host, and when. */
function hostNext(h: Host, now: number): { text: string; tone: "plain" | "hot" | "bad" | "good" } {
  if (h.status === "provisioning") return { text: `booting · timeout in ${dur(ms(h.boot_deadline) - now)}`, tone: "hot" };
  if (now - ms(h.last_sync_at) > 60_000) return { text: `silent for ${dur(now - ms(h.last_sync_at))}`, tone: "bad" };
  if (h.delete_at) return { text: `empty · deleted in ${dur(ms(h.delete_at) - now)}`, tone: "hot" };
  return { text: `in use · hour paid until ${dur(ms(h.billed_until) - now)}`, tone: "good" };
}

export default function FleetClient() {
  const { getToken } = useAuth();
  const [data, setData] = useState<Fleet | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadedAt, setLoadedAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async () => {
    const res = await api("/admin/fleet", { token: await getToken(), cache: "no-store" }).catch(() => null);
    if (!res?.ok) {
      setError(res?.status === 403 ? "This account isn't an admin." : `Couldn't load the fleet (${res?.status ?? "network"}).`);
      return;
    }
    setData((await res.json()) as Fleet);
    setError(null);
    setLoadedAt(Date.now());
  }, [getToken]);

  // Stop a customer VM now: its row goes, the host shuts it down at its next report (~15 s).
  const [stopping, setStopping] = useState<string | null>(null);
  const stop = async (s: Session) => {
    if (!window.confirm(`Stop ${s.name} (${s.email ?? "unknown"}) now? Their Windows session is lost.`)) return;
    setStopping(s.name);
    const res = await api("/admin/fleet/stop", { method: "POST", token: await getToken(), body: JSON.stringify({ name: s.name }) }).catch(() => null);
    setStopping(null);
    if (!res?.ok) setError(`Couldn't stop ${s.name} (${(await res?.json().catch(() => null))?.error ?? res?.status ?? "network"}).`);
    await load();
  };

  useEffect(() => {
    load();
    const poll = setInterval(load, 10_000);
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(poll);
      clearInterval(tick);
    };
  }, [load]);

  if (!data) return <p className="px-6 py-32 text-center text-brand-navy/60">{error ?? "Loading cloud PCs…"}</p>;

  const hostOf = new Map(data.hosts.map((h) => [h.id, h]));
  const active = data.sessions.filter((s) => s.status === "running" || s.status === "starting");
  const waiting = data.sessions.filter((s) => s.status === "waiting");
  const slots = data.hosts.filter((h) => h.status === "ready").reduce((n, h) => n + h.slots, 0);
  const rate = (HOURLY[data.config.plan] ?? 0) * data.hosts.length;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Cloud PCs</h1>
          <p className="text-sm text-brand-navy/55">
            {data.config.plan} · {data.config.region} · {data.config.slots} VMs per host · max {data.config.max_hosts} hosts · updated {dur(now - loadedAt)} ago
            {error && <span className="text-red-600"> · {error}</span>}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Servers" value={String(data.hosts.length)} sub={`${data.hosts.filter((h) => h.status === "provisioning").length} booting`} />
        <Stat label="PCs in use" value={String(active.length)} sub={`${waiting.length} waiting for a server`} />
        <Stat label="Capacity" value={`${active.length}/${slots}`} sub="PCs in use / room on ready servers" />
        <Stat label="Server cost now" value={`$${rate.toFixed(2)}/h`} sub={rate ? `≈ $${(rate * 24).toFixed(0)} per day at this rate` : "nothing running"} />
      </div>

      <section className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">Servers</h2>
        {!data.hosts.length ? (
          <p className="mt-3 text-sm text-brand-navy/55">No servers running. One is started as soon as a customer connects.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-brand-navy/50">
                <tr>
                  <th className="py-2 pr-4 font-medium">Host</th>
                  <th className="py-2 pr-4 font-medium">VMs</th>
                  <th className="py-2 pr-4 font-medium">RAM</th>
                  <th className="py-2 pr-4 font-medium">CPU (load)</th>
                  <th className="py-2 pr-4 font-medium">Bandwidth (in / out)</th>
                  <th className="py-2 pr-4 font-medium">Up</th>
                  <th className="py-2 pr-4 font-medium">Last report</th>
                  <th className="py-2 font-medium">Next</th>
                </tr>
              </thead>
              <tbody>
                {data.hosts.map((h) => {
                  const st = h.stats ?? {};
                  const memUsed = (st.mem_total_mb ?? 0) - (st.mem_available_mb ?? 0);
                  const next = hostNext(h, now);
                  return (
                    <tr key={h.id} className="border-t border-brand-navy/10 align-top">
                      <td className="py-3 pr-4">
                        <p className="font-medium tabular-nums">{h.ip ?? "no IP yet"}</p>
                        <p className="text-xs text-brand-navy/50">{h.id.slice(0, 8)}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <Meter value={h.used} max={h.slots} label={`${h.used}/${h.slots}`} />
                      </td>
                      <td className="py-3 pr-4">
                        {st.mem_total_mb ? <Meter value={memUsed} max={st.mem_total_mb} label={`${gb(memUsed)} / ${gb(st.mem_total_mb)}`} /> : "n/a"}
                      </td>
                      <td className="py-3 pr-4">
                        {st.cpus ? <Meter value={st.load1 ?? 0} max={st.cpus} label={`${(st.load1 ?? 0).toFixed(2)} / ${st.cpus} cores`} /> : "n/a"}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">
                        <p className="font-medium">
                          {st.net_in_kbps === undefined ? "live n/a" : `${mbps(st.net_in_kbps)} / ${mbps(st.net_out_kbps)}`}
                        </p>
                        {h.bandwidth && (
                          <p className="text-xs text-brand-navy/50">
                            today {bytes(h.bandwidth.today_in)} / {bytes(h.bandwidth.today_out)} · total {bytes(h.bandwidth.total_in)} / {bytes(h.bandwidth.total_out)}
                          </p>
                        )}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">
                        {dur(now - ms(h.created_at))}
                        {h.ready_at && <p className="text-xs text-brand-navy/50">ready after {dur(ms(h.ready_at) - ms(h.created_at))}</p>}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{h.last_sync_at ? `${dur(now - ms(h.last_sync_at))} ago` : "never"}</td>
                      <td className="py-3">
                        <Badge tone={next.tone}>{next.text}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">Customer PCs</h2>
        {!data.sessions.length ? (
          <p className="mt-3 text-sm text-brand-navy/55">No customer PCs right now.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-brand-navy/50">
                <tr>
                  <th className="py-2 pr-4 font-medium">User</th>
                  <th className="py-2 pr-4 font-medium">VM</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Host</th>
                  <th className="py-2 pr-4 font-medium">CPU / RAM</th>
                  <th className="py-2 pr-4 font-medium">Network (in / out)</th>
                  <th className="py-2 pr-4 font-medium">Running for</th>
                  <th className="py-2 pr-4 font-medium">App last seen</th>
                  <th className="py-2 pr-4 font-medium">Stops in</th>
                  <th className="py-2 font-medium" />
                </tr>
              </thead>
              <tbody>
                {data.sessions.map((s) => {
                  const h = s.host ? hostOf.get(s.host) : undefined;
                  const vm = h?.stats?.vms?.[s.name];
                  const idleFirst = ms(s.idle_kill_at) <= ms(s.expires_at);
                  const left = ms(s.ends_at) - now;
                  return (
                    <tr key={s.name} className="border-t border-brand-navy/10 align-top">
                      <td className="py-3 pr-4">{s.email ?? "unknown"}</td>
                      <td className="py-3 pr-4">
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-brand-navy/50">
                          {s.size}
                          {s.layout ? ` · ${s.layout}` : ""}
                        </p>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge tone={s.status === "running" ? "good" : s.status === "waiting" ? "hot" : "plain"}>{s.status}</Badge>
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{h?.ip ?? (s.status === "waiting" ? "waiting for a host" : "n/a")}</td>
                      <td className="py-3 pr-4 tabular-nums">
                        {vm ? `${(vm.cpu_pct ?? 0).toFixed(0)}% · ${gb(vm.rss_mb)}` : "n/a"}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">
                        {vm?.net_in_kbps === undefined ? "n/a" : `${mbps(vm.net_in_kbps)} / ${mbps(vm.net_out_kbps)}`}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{dur(now - ms(s.created_at))}</td>
                      <td className="py-3 pr-4 tabular-nums">{s.last_seen_at ? `${dur(now - ms(s.last_seen_at))} ago` : "never"}</td>
                      <td className="py-3 pr-4 tabular-nums">
                        <p className={left < 15 * 60_000 ? "font-semibold text-red-600" : "font-medium"}>{dur(left)}</p>
                        <p className="text-xs text-brand-navy/50">{idleFirst ? "app closed: idle stop" : "3 h session limit"}</p>
                      </td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => stop(s)}
                          disabled={stopping === s.name}
                          className="rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:bg-[#F3A5A5]"
                        >
                          {stopping === s.name ? "Stopping…" : "Stop"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-3 text-xs text-brand-navy/50">CPU in % of one core. Network in = downloaded by the VM, out = sent (the video stream). Live numbers appear once the hosts run the updated agent.</p>
      </section>
    </div>
  );
}
