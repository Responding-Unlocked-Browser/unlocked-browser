"use client";

// Admin → Coupons. Create discount codes and switch them on/off. Each one is a Stripe promotion code,
// so customers type it on the Stripe payment page ("Add promotion code") and Stripe applies it.
// Backend: GET/POST /admin/coupons, POST /admin/coupons/:id/active (admin-only).
import { useAuth } from "@clerk/nextjs";
import { Check, Copy, Plus, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card, PageHeader, Pill, Stat, usd2, when } from "./ui";

type Coupon = {
  id: string;
  code: string;
  active: boolean;
  createdAt: number;
  expiresAt: number | null;
  maxRedemptions: number | null;
  timesRedeemed: number;
  firstTimeOnly: boolean;
  minimumCents: number | null;
  percentOff: number | null;
  amountOffCents: number | null;
  valid: boolean;
  note: string | null;
  live: boolean;
};

const input = "w-full rounded-xl border border-brand-navy/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-blue";
const label = "mb-1 block text-xs font-semibold text-brand-navy/60";

const discountOf = (c: Pick<Coupon, "percentOff" | "amountOffCents">) =>
  c.percentOff != null ? `${c.percentOff}% off` : c.amountOffCents != null ? `${usd2(c.amountOffCents).replace(".00", "")} off` : "—";

function stateOf(c: Coupon): { text: string; tone: string } {
  if (c.expiresAt && c.expiresAt < Date.now()) return { text: "Expired", tone: "bg-brand-navy/10 text-brand-navy/60" };
  if (c.maxRedemptions != null && c.timesRedeemed >= c.maxRedemptions) return { text: "Used up", tone: "bg-brand-navy/10 text-brand-navy/60" };
  if (!c.active || !c.valid) return { text: "Off", tone: "bg-brand-navy/10 text-brand-navy/60" };
  return { text: "Active", tone: "bg-[#2FBF71]/15 text-[#1a7a47]" };
}

const randomCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => chars[n % chars.length]).join("");
};

function CopyCode({ code }: { code: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(code);
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      className="inline-flex items-center gap-1.5 rounded-md font-mono font-semibold hover:text-brand-blue"
      title="Copy code"
    >
      {code}
      {done ? <Check className="size-3.5 text-[#1a7a47]" aria-label="Copied" /> : <Copy className="size-3.5 opacity-40" aria-hidden />}
    </button>
  );
}

function CreateCoupon({ onCreated }: { onCreated: (c: Coupon) => void }) {
  const { getToken } = useAuth();
  const [code, setCode] = useState("");
  const [kind, setKind] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("20");
  const [max, setMax] = useState("");
  const [expires, setExpires] = useState("");
  const [minimum, setMinimum] = useState("");
  const [firstTime, setFirstTime] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<Coupon | null>(null);

  const clean = code.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
  const n = Number(value);
  const preview = [
    clean || "CODE",
    n > 0 ? (kind === "percent" ? `${n}% off` : `$${n} off`) : "—",
    max ? `${max} use${max === "1" ? "" : "s"}` : "unlimited uses",
    expires ? `until ${new Date(`${expires}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}` : "no expiry",
    firstTime ? "first order only" : null,
    minimum ? `min. order $${minimum}` : null,
  ].filter(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setCreated(null);
    const res = await api("/admin/coupons", {
      method: "POST",
      token: await getToken(),
      body: JSON.stringify({
        code: clean,
        kind,
        value: n,
        maxRedemptions: max ? Number(max) : null,
        // End of the chosen day, Pacific time.
        expiresAt: expires ? `${expires}T23:59:59-08:00` : null,
        minimumUsd: minimum ? Number(minimum) : null,
        firstTimeOnly: firstTime,
        note: note.trim() || undefined,
      }),
    }).catch(() => null);
    setBusy(false);
    const body = await res?.json().catch(() => null);
    if (!res?.ok) {
      setError(body?.error ?? "Couldn't create the coupon. Try again.");
      return;
    }
    setCreated(body.coupon);
    onCreated(body.coupon);
    setCode("");
    setNote("");
  };

  return (
    <Card title="New coupon">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <label htmlFor="cp-code" className={label}>Code customers type</label>
            <div className="flex gap-2">
              <input
                id="cp-code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="LAUNCH20"
                maxLength={40}
                pattern="[A-Za-z0-9\-]{3,40}"
                title="3–40 letters, digits or dashes"
                className={`${input} font-mono uppercase`}
                autoComplete="off"
              />
              <button type="button" onClick={() => setCode(randomCode())} className="shrink-0 rounded-xl border border-brand-navy/15 bg-white px-3 text-sm font-medium hover:border-brand-blue">
                Random
              </button>
            </div>
          </div>
          <div>
            <span className={label}>Discount</span>
            <div className="flex rounded-xl border border-brand-navy/15 bg-white p-0.5" role="radiogroup" aria-label="Discount type">
              {(["percent", "amount"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={kind === k}
                  onClick={() => setKind(k)}
                  className={`flex-1 rounded-[10px] py-1.5 text-sm font-semibold ${kind === k ? "bg-brand-navy text-white" : "text-brand-navy/70"}`}
                >
                  {k === "percent" ? "% off" : "$ off"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="cp-value" className={label}>{kind === "percent" ? "Percent" : "Dollars"}</label>
            <div className="relative">
              <input id="cp-value" type="number" required min={1} max={kind === "percent" ? 100 : 10000} step={kind === "percent" ? 1 : 0.01} value={value} onChange={(e) => setValue(e.target.value)} className={`${input} ${kind === "amount" ? "pl-6" : "pr-7"}`} />
              <span className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-sm text-brand-navy/50 ${kind === "amount" ? "left-3" : "right-3"}`}>{kind === "percent" ? "%" : "$"}</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="cp-max" className={label}>Max uses <span className="font-normal">(blank = unlimited)</span></label>
            <input id="cp-max" type="number" min={1} step={1} value={max} onChange={(e) => setMax(e.target.value)} placeholder="∞" className={input} />
          </div>
          <div>
            <label htmlFor="cp-exp" className={label}>Expires after <span className="font-normal">(PT, optional)</span></label>
            <input id="cp-exp" type="date" value={expires} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setExpires(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="cp-min" className={label}>Minimum order <span className="font-normal">(optional)</span></label>
            <div className="relative">
              <input id="cp-min" type="number" min={1} step={1} value={minimum} onChange={(e) => setMinimum(e.target.value)} placeholder="none" className={`${input} pl-6`} />
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-brand-navy/50">$</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[2fr_1fr] sm:items-end">
          <div>
            <label htmlFor="cp-note" className={label}>Note <span className="font-normal">(who it&apos;s for, optional)</span></label>
            <input id="cp-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} placeholder="e.g. @creator launch video, campus flyer…" className={input} />
          </div>
          <label className="flex items-center gap-2 pb-2 text-sm">
            <input type="checkbox" checked={firstTime} onChange={(e) => setFirstTime(e.target.checked)} className="size-4 accent-brand-blue" />
            First order only (new customers)
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-navy/10 pt-4">
          <p className="text-sm text-brand-navy/70">
            {preview.map((p, i) => (
              <span key={i}>
                {i > 0 && <span className="text-brand-navy/30"> · </span>}
                {i === 0 ? <span className="font-mono font-semibold text-brand-navy">{p}</span> : p}
              </span>
            ))}
          </p>
          <button type="submit" disabled={busy || !clean} className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue disabled:opacity-50">
            <Plus className="size-4" aria-hidden />
            {busy ? "Creating…" : "Create coupon"}
          </button>
        </div>
      </form>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      {created && (
        <p className="mt-3 rounded-2xl bg-brand-ice px-4 py-3 text-sm">
          <CopyCode code={created.code} /> is live: {discountOf(created)}. Customers enter it on the payment page.
        </p>
      )}
    </Card>
  );
}

export default function CouponsClient() {
  const { getToken } = useAuth();
  const [list, setList] = useState<Coupon[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [show, setShow] = useState<"active" | "all">("active");

  const fetchList = useCallback(async () => {
    const res = await api("/admin/coupons", { token: await getToken(), cache: "no-store" }).catch(() => null);
    const body = await res?.json().catch(() => null);
    if (!res?.ok) return { error: res?.status === 403 ? "This account isn't an admin." : body?.error ?? "Couldn't load coupons." };
    return { coupons: body.coupons as Coupon[] };
  }, [getToken]);

  const apply = (r: { error?: string; coupons?: Coupon[] }) => {
    setError(r.error ?? "");
    if (r.coupons) setList(r.coupons);
  };
  const load = async () => apply(await fetchList());

  useEffect(() => {
    let alive = true;
    void fetchList().then((r) => alive && apply(r));
    return () => {
      alive = false;
    };
  }, [fetchList]);

  const toggle = async (c: Coupon) => {
    setBusy(c.id);
    const res = await api(`/admin/coupons/${c.id}/active`, { method: "POST", token: await getToken(), body: JSON.stringify({ active: !c.active }) }).catch(() => null);
    const body = await res?.json().catch(() => null);
    setBusy(null);
    if (!res?.ok) return setError(body?.error ?? "Couldn't update the coupon.");
    setList((l) => l?.map((x) => (x.id === c.id ? body.coupon : x)) ?? null);
  };

  const live = list?.filter((c) => stateOf(c).text === "Active") ?? [];
  const shown = show === "active" ? live : list ?? [];
  const uses = list?.reduce((n, c) => n + c.timesRedeemed, 0) ?? 0;

  return (
    <>
      <PageHeader title="Coupons" sub="Discount codes for the Stripe payment page. Every code applies once per order and to the whole order.">
        <button onClick={() => void load()} className="inline-flex items-center gap-1.5 rounded-full border border-brand-navy/15 bg-white px-3 py-1 text-sm font-medium hover:border-brand-blue">
          <RefreshCw className="size-3.5" aria-hidden /> Refresh
        </button>
      </PageHeader>

      <div className="grid grid-cols-3 gap-4">
        <Stat label="Active codes" value={list ? String(live.length) : "…"} />
        <Stat label="All codes" value={list ? String(list.length) : "…"} />
        <Stat label="Times used" value={list ? String(uses) : "…"} sub="across all codes" />
      </div>

      <CreateCoupon onCreated={(c) => setList((l) => [c, ...(l ?? [])])} />

      <Card
        title="Codes"
        action={
          <div className="flex rounded-full border border-brand-navy/15 bg-white p-0.5 text-sm">
            {(["active", "all"] as const).map((k) => (
              <button key={k} onClick={() => setShow(k)} aria-pressed={show === k} className={`rounded-full px-3 py-0.5 font-medium capitalize ${show === k ? "bg-brand-navy text-white" : "text-brand-navy/70"}`}>
                {k}
              </button>
            ))}
          </div>
        }
      >
        {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}
        {!list ? (
          !error && <p className="text-sm text-brand-navy/55">Loading…</p>
        ) : !shown.length ? (
          <p className="text-sm text-brand-navy/55">{show === "active" ? "No active codes. Create one above." : "No codes yet."}</p>
        ) : (
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-brand-navy/55">
                <tr>
                  <th className="px-2 py-1.5 font-medium">Code</th>
                  <th className="px-2 py-1.5 font-medium">Discount</th>
                  <th className="px-2 py-1.5 font-medium">Used</th>
                  <th className="px-2 py-1.5 font-medium">Expires (PT)</th>
                  <th className="px-2 py-1.5 font-medium">Rules</th>
                  <th className="px-2 py-1.5 font-medium">Status</th>
                  <th className="px-2 py-1.5" />
                </tr>
              </thead>
              <tbody>
                {shown.map((c) => {
                  const st = stateOf(c);
                  const rules = [c.firstTimeOnly && "first order", c.minimumCents && `min ${usd2(c.minimumCents).replace(".00", "")}`].filter(Boolean).join(" · ");
                  return (
                    <tr key={c.id} className="border-t border-brand-navy/5 align-top">
                      <td className="px-2 py-2">
                        <CopyCode code={c.code} />
                        {c.note && <p className="max-w-[220px] truncate text-xs text-brand-navy/50" title={c.note}>{c.note}</p>}
                        {!c.live && <Pill className="mt-0.5 bg-brand-butter">test mode</Pill>}
                      </td>
                      <td className="px-2 py-2 font-medium">{discountOf(c)}</td>
                      <td className="px-2 py-2 tabular-nums">
                        {c.timesRedeemed}
                        <span className="text-brand-navy/45"> / {c.maxRedemptions ?? "∞"}</span>
                      </td>
                      <td className="whitespace-nowrap px-2 py-2">{c.expiresAt ? when(c.expiresAt) : <span className="text-brand-navy/40">never</span>}</td>
                      <td className="px-2 py-2 text-brand-navy/70">{rules || <span className="text-brand-navy/40">—</span>}</td>
                      <td className="px-2 py-2"><Pill className={st.tone}>{st.text}</Pill></td>
                      <td className="px-2 py-2 text-right">
                        <button
                          onClick={() => void toggle(c)}
                          disabled={busy === c.id}
                          className={`rounded-full px-3 py-1 text-xs font-semibold disabled:opacity-40 ${c.active ? "border border-brand-navy/15 bg-white hover:border-red-400 hover:text-red-600" : "bg-brand-navy text-white hover:bg-brand-blue"}`}
                        >
                          {busy === c.id ? "…" : c.active ? "Turn off" : "Turn on"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
