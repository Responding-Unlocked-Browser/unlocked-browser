import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy | Unlocked Browser" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="November 21, 2026">
      <p>
        This page explains what {site.name} collects, why, and who helps us run the service. It&apos;s shorter than a
        syllabus and, unlike a syllabus, we&apos;ve read it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Your account: name and email, and the Google or Microsoft account you sign in with.</li>
        <li>Your order: what you bought, the price, and the shipping address for your USB Key.</li>
        <li>Your school email, only if you ask for the student discount, to check you&apos;re a student.</li>
        <li>Your Key: its ID, the laptop it&apos;s paired to, and when it connects.</li>
        <li>How the site is used: pages visited and steps in checkout, so we can improve it.</li>
      </ul>
      <h2>What we don&apos;t do</h2>
      <ul>
        <li>We don&apos;t sell your data. We&apos;re in the Windows business.</li>
        <li>We never see your full card number. Payments are handled by Stripe.</li>
        <li>We don&apos;t ask for anything we don&apos;t need to ship a Key and count your days.</li>
      </ul>
      <h2>Who helps us</h2>
      <ul>
        <li>Clerk (sign-in), Stripe (payments), Supabase (database), Resend (email), PostHog (site analytics) and Vercel (hosting).</li>
      </ul>
      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your data at any time by writing to{" "}
        <a className="text-brand-blue underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        . A human answers, usually faster than your professor.
      </p>
    </LegalPage>
  );
}
