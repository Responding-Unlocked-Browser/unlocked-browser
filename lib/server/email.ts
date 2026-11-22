import "server-only";
import { Resend } from "resend";
import { shippingDays, site } from "@/lib/site";

const from = () => process.env.RESEND_FROM ?? `${site.name} <onboarding@resend.dev>`;

async function send(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(`[email] RESEND_API_KEY not set; skipped "${subject}" to ${to}`);
    return { skipped: true as const };
  }
  const { error } = await new Resend(key).emails.send({ from: from(), to, subject, text });
  if (error) throw new Error(`Resend: ${error.message}`);
  return { skipped: false as const };
}

export const sendStudentVerification = (to: string, link: string) =>
  send(
    to,
    "Verify your student email for SuperVM",
    `Click this link to get 50% off SuperVM:\n\n${link}\n\nThe link works for 1 hour. If you didn't ask for this, ignore this email.`,
  );

export const sendOrderConfirmation = (to: string, o: { label: string; keyId: string; total: string }) =>
  send(
    to,
    `Your SuperVM Key is on its way (${o.keyId})`,
    `Thanks for your order: ${o.label} of Windows, ${o.total}.\n\nYour SuperVM Key ${o.keyId} ships free and arrives in ${shippingDays}. When it lands, plug it into your laptop, set your password and click Connect.\n\nQuestions? Reply to this email or write to ${site.email}.`,
  );
