"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Lock } from "lucide-react";

// Plain card form (pattern: 21st.dev felipemenezes098/payment-1). Demo only: nothing is charged.
const inputClass =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const digits = (v: string) => v.replace(/\D/g, "");

export function PaymentForm({
  amount,
  onPay,
  disabled,
}: {
  amount: number;
  /** Throw to show an error under the button. */
  onPay: () => Promise<void>;
  disabled?: boolean;
}) {
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof card) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;
    if (k === "number") v = digits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    if (k === "expiry") v = digits(v).slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
    if (k === "cvc") v = digits(v).slice(0, 4);
    setCard((c) => ({ ...c, [k]: v }));
    setError("");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (digits(card.number).length < 15) return setError("Enter your card number.");
    if (!card.name.trim()) return setError("Enter the name on your card.");
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) return setError("Enter the expiry as MM/YY.");
    if (card.cvc.length < 3) return setError("Enter the 3 or 4 digit code on the back.");
    setBusy(true);
    try {
      await onPay();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment didn't go through. Try again.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="w-full rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8" aria-label="Payment">
      <h2 className="text-lg font-semibold">Pay with card</h2>
      <div className="mt-5 grid grid-cols-2 gap-4">
        <label className="col-span-2 flex flex-col gap-1.5 text-sm font-medium">
          Card number
          <input className={inputClass} inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" value={card.number} onChange={set("number")} disabled={busy || disabled} />
        </label>
        <label className="col-span-2 flex flex-col gap-1.5 text-sm font-medium">
          Name on card
          <input className={inputClass} autoComplete="cc-name" placeholder="Alex Rivera" value={card.name} onChange={set("name")} disabled={busy || disabled} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Expiry
          <input className={inputClass} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={set("expiry")} disabled={busy || disabled} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          CVC
          <input className={inputClass} inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={set("cvc")} disabled={busy || disabled} />
        </label>
      </div>

      <button
        type="submit"
        disabled={busy || disabled}
        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-yellow text-base font-semibold text-brand-navy transition-colors hover:bg-brand-amber disabled:opacity-60"
      >
        {busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
        {disabled ? "Paid" : busy ? "Paying…" : `Pay $${amount}`}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-center text-sm text-[#E5484D]">
          {error}
        </p>
      )}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
        <Lock className="size-3.5" aria-hidden /> Test mode. No real charge.
      </p>
    </form>
  );
}
