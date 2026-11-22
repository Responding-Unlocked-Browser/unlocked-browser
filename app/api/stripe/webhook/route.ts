import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getPlan, planLabel } from "@/lib/site";
import { stripe } from "@/lib/server/stripe";
import { db } from "@/lib/server/supabase";
import { sendOrderConfirmation } from "@/lib/server/email";
import { track } from "@/lib/server/posthog";

// 80 random bits from a CSPRNG, e.g. SVM-4F2A9-1C7E0-B3D21-8A6F4
const keyId = () => {
  const h = randomBytes(10).toString("hex").toUpperCase();
  return `SVM-${h.slice(0, 5)}-${h.slice(5, 10)}-${h.slice(10, 15)}-${h.slice(15, 20)}`;
};

// Stripe → us. Marks the order paid, creates the Key and emails the customer. Idempotent per order.
export async function POST(req: Request) {
  const s = stripe();
  const supa = db();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!s || !supa || !secret) return NextResponse.json({ error: "not configured" }, { status: 503 });

  let event: Stripe.Event;
  try {
    event = s.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return NextResponse.json({ error: "bad signature" }, { status: 400 });
  }

  // Fulfil only once money has actually arrived: card payments settle in "completed";
  // delayed methods (bank debits) settle later in "async_payment_succeeded".
  const paidEvent = event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded";
  const session = paidEvent ? (event.data.object as Stripe.Checkout.Session) : null;
  if (session && session.payment_status === "paid") {
    const orderId = session.metadata?.order_id;
    if (!orderId) return NextResponse.json({ ok: true });

    const { data: order } = await supa
      .from("orders")
      .update({
        status: "paid",
        paid_at: new Date().toISOString(),
        email: session.customer_details?.email ?? undefined,
        shipping: session.collected_information?.shipping_details ?? null,
      })
      .eq("id", orderId)
      .eq("status", "pending") // only the first delivery of this event does the work
      .select("id, plan, qty, days, amount_cents, email, user_id")
      .maybeSingle();

    if (order) {
      const id = keyId();
      await supa.from("keys").insert({ id, order_id: order.id, user_id: order.user_id, days: order.days, status: "preparing" });
      if (order.email) {
        await sendOrderConfirmation(order.email, {
          label: planLabel(getPlan(order.plan), order.qty),
          keyId: id,
          total: `$${(order.amount_cents / 100).toFixed(2)}`,
        }).catch((e) => console.error("[webhook] email failed", e));
      }
      await track(order.email ?? order.id, "purchase_completed", { plan: order.plan, qty: order.qty, amount: order.amount_cents / 100 });
    }
  }
  return NextResponse.json({ ok: true });
}
