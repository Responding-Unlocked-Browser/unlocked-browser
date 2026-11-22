import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms | Unlocked Browser" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="November 21, 2026">
      <p>By buying or using {site.name} you agree to these terms. They&apos;re short on purpose. You have a paper due.</p>
      <h2>The service</h2>
      <ul>
        <li>You buy days or weeks of access to a real Windows 10 PC that opens in a window on your desktop.</li>
        <li>The PC itself runs in the cloud. On your laptop, it&apos;s one window, not a takeover of your screen or your machine.</li>
        <li>Access works through your Key, a USB drive that pairs to one laptop and your password.</li>
        <li>Your days start when your Key is first paired, not when you order it.</li>
        <li>We don&apos;t modify LockDown Browser or any other app; they run as their makers built them.</li>
      </ul>
      <h2>Student discount</h2>
      <p>The 50% student price needs a school email we can verify. We may ask for more proof if something looks wrong. (We&apos;ve seen things.)</p>
      <h2>Using it fairly</h2>
      <ul>
        <li>Don&apos;t share your Key or password, and don&apos;t try to copy the Key.</li>
        <li>Use {site.name} for school and anything else that&apos;s legal. We know it&apos;s Windows; even Windows has limits.</li>
        <li>Your school sets its own rules, including exam rules. Following them is on you. We give you a Windows PC in a window, not a note from your dean.</li>
        <li>We can lock a Key that&apos;s being misused.</li>
      </ul>
      <h2>Your Key</h2>
      <p>If your Key breaks, we replace it free. If you lose it, lock it from your account and order a replacement. Your remaining days come with you; the Key itself is gone. Check the laundry.</p>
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
