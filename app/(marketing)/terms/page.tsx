import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms | Responding Unlocked Browser" };

const mail = (
  <a className="text-brand-blue underline" href={`mailto:${site.email}`}>
    {site.email}
  </a>
);

export default function TermsPage() {
  return (
    <LegalPage title="Terms of sale and service" updated="November 23, 2026">
      <p>
        These terms apply when you buy or use {site.name}, a Windows PC in the cloud unlocked by a USB Key for running
        Windows software, such as LockDown Browser. You accept them by ticking the box at checkout. Version {legal.termsVersion}.
      </p>

      <h2>Who we are</h2>
      <p>
        {site.name} is run by {legal.owner || "its founder"}, an individual business registered in France ({legal.status}). Full details are on
        our <Link className="text-brand-blue underline" href="/legal">Legal notice</Link> page. Contact: {mail}.
      </p>

      <h2>What you buy</h2>
      <ul>
        <li>Days or weeks of access to a Windows PC that runs in the cloud (for LockDown Browser and other Windows software), plus an Unlocked Key (a USB drive) that unlocks it.</li>
        <li>Your days start when your Key is first paired. The Key pairs to one laptop and your password.</li>
        <li>We sell only to customers in the United States, and we ship only to US addresses.</li>
        <li>Prices are in US dollars and shown at checkout before you pay. Payment is taken by Stripe when you order.</li>
        <li>The charge shows on your card statement as <strong>UNLOCKEDBROWSER</strong>.</li>
        <li>The Key ships free, usually in 2-4 days. We&apos;ll tell you if there&apos;s a delay.</li>
        <li>You must be 18 or older, or have permission from a parent or guardian who accepts these terms for you.</li>
      </ul>

      <h2>All sales are final: no refunds, no returns</h2>
      <ul>
        <li>
          <strong>Once you pay, your order is final.</strong> We don&apos;t give refunds, take returns, make exchanges or cancel orders, including for
          days you don&apos;t use, a lost Key, or a change of mind. The only exception is below.
        </li>
        <li>
          <strong>If we can&apos;t ship your Key on time:</strong> if we can&apos;t ship it within the time we told you (or within 30 days if we
          didn&apos;t give one), we&apos;ll email you and you can choose to cancel for a full refund or wait. If we can&apos;t ship it at all, we
          refund you in full.
        </li>
        <li>Don&apos;t send your Key back: returned Keys aren&apos;t refunded.</li>
        <li>If your Key arrives broken or stops working through no fault of yours, we replace it free. That&apos;s a replacement, not a refund.</li>
        <li>If we can&apos;t provide the service because of a problem on our side, we add the days you couldn&apos;t use to your Key.</li>
        <li>
          By ticking the box at checkout, you ask us to start right away (preparing and shipping your Key and reserving your cloud PC). If a law
          that applies to you still gives you a right to cancel, you lose it once the service has been provided, and it applies only as far as that
          law requires.
        </li>
      </ul>

      <h2>Using it fairly</h2>
      <ul>
        <li>Don&apos;t share your Key or password, or try to copy, open or reverse-engineer the Key.</li>
        <li>Don&apos;t use {site.name} for anything illegal, to break your school&apos;s rules (including exam and academic-integrity rules), or to attack other systems.</li>
        <li>You&apos;re responsible for having licences for the software you install on your cloud PC.</li>
        <li>We can lock a Key that&apos;s being misused, without refund.</li>
      </ul>

      <h2>Chargebacks</h2>
      <p>
        If something&apos;s wrong, write to us first so we can fix it. If you dispute a valid payment with your bank, we&apos;ll send
        the bank your order and the terms you accepted, and we may lock the Key while the dispute is open.
      </p>

      <h2>Your Key and your files</h2>
      <ul>
        <li>Lost your Key? Lock it from your account and order a replacement.</li>
        <li>Keep copies of important files. We aren&apos;t responsible for files left on the cloud PC after your access ends.</li>
      </ul>

      <h2>Our responsibility</h2>
      <ul>
        <li>We work to keep the service running but can&apos;t promise it will never be interrupted, for example during maintenance or outages at our providers.</li>
        <li>
          As far as the law allows, our total liability for any claim is limited to the amount you paid for the order concerned, and we aren&apos;t liable
          for indirect losses such as lost data, grades or income. This doesn&apos;t limit liability for gross negligence, intentional wrongdoing, or
          injury, or any other liability that can&apos;t be limited by law.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>We may update these terms. The version you accepted at checkout applies to that order.</p>

      <h2>Law and disputes</h2>
      <ul>
        <li>The consumer protection law of the US state where you live applies. For everything else, French law applies.</li>
        <li>
          Please contact us first at {mail}. You may also use a consumer mediator for free
          {legal.mediator.name ? (
            <>
              :{" "}
              <a className="text-brand-blue underline" href={legal.mediator.url}>
                {legal.mediator.name}
              </a>
            </>
          ) : (
            " (details on request)"
          )}
          , or go to the courts of their place of residence.
        </li>
      </ul>
    </LegalPage>
  );
}
