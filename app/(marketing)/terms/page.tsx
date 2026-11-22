import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms — Responding Unlocked Browser" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="November 21, 2026">
      <p>By buying or using Responding Unlocked Browser you agree to these terms.</p>
      <h2>The service</h2>
      <ul>
        <li>You buy days or weeks of access to a Windows PC that runs in the cloud.</li>
        <li>Access works through your Unlocked Key, a USB drive that pairs to one laptop and your password.</li>
        <li>Your days start when your Key is first paired.</li>
      </ul>
      <h2>Student discount</h2>
      <p>The 50% student price needs a school email we can verify. We may ask for more proof if something looks wrong.</p>
      <h2>Using it fairly</h2>
      <ul>
        <li>Don&apos;t share your Key or password, or try to copy the Key.</li>
        <li>Don&apos;t use Responding Unlocked Browser for anything illegal, or to break your school&apos;s rules, including exam rules.</li>
        <li>We can lock a Key that&apos;s being misused.</li>
      </ul>
      <h2>Your Key</h2>
      <p>If your Key breaks, we replace it free. If you lose it, lock it from your account and order a replacement.</p>
      <h2>Contact</h2>
      <p>
        Questions:{" "}
        <a className="text-brand-blue underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
    </LegalPage>
  );
}
