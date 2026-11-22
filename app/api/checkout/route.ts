import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { clampQty, getPlan, planLabel, priceFor } from "@/lib/site";
import { stripe } from "@/lib/server/stripe";
import { db } from "@/lib/server/supabase";
import { verifiedStudent } from "@/lib/server/student";

// POST { plan, qty } → creates a pending order and a Stripe Checkout session, returns its URL.
// The student price is decided here from the verified-student cookie, never from the browser.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const plan = getPlan(body.plan);
  const qty = clampQty(plan, Number(body.qty));
  const { userId } = await auth();
  const user = userId ? await currentUser() : null;
  const accountEmail = user?.primaryEmailAddress?.emailAddress ?? null;
  const studentEmail = await verifiedStudent();
  const student = !!studentEmail;
  const amount = priceFor(plan, qty, student);
  const label = planLabel(plan, qty);

  const s = stripe();
  const supa = db();
  if (!s || !supa) return NextResponse.json({ error: "Payments aren't set up yet." }, { status: 503 });

  const { data: order, error } = await supa
    .from("orders")
    .insert({ user_id: userId, plan: plan.id, qty, days: qty * plan.days, amount_cents: amount * 100, student, email: accountEmail ?? studentEmail })
    .select("id")
    .single();
  if (error || !order) return NextResponse.json({ error: "Couldn't start checkout. Try again." }, { status: 500 });

  const origin = new URL(req.url).origin;
  const session = await s.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: amount * 100,
          product_data: {
            name: `SuperVM: ${label} of Windows`,
            description: `${student ? "Student price (50% off). " : ""}USB Key and shipping included.`,
          },
        },
      },
    ],
    customer_email: accountEmail ?? studentEmail ?? undefined,
    shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "IE", "FR", "DE", "NL", "BE", "ES", "IT", "AU", "NZ"] },
    client_reference_id: userId ?? undefined,
    metadata: { order_id: order.id, plan: plan.id, qty: String(qty), student: String(student) },
    success_url: `${origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout?plan=${plan.id}&qty=${qty}`,
  });

  await supa.from("orders").update({ stripe_session_id: session.id }).eq("id", order.id);
  return NextResponse.json({ url: session.url });
}
