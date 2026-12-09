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
    <LegalPage title="Terms of sale and service" updated="December 9, 2026">
      <p>
        These terms apply when you buy or use {site.name}, a Windows PC in the cloud that you reach through our app.
        You accept them by ticking the box at checkout. Version {legal.termsVersion}.
      </p>

      <h2>Who we are</h2>
      <p>
        {site.name} is run by {legal.owner || "its founder"}, an individual business registered in France ({legal.status}). Full details are on
        our <Link className="text-brand-blue underline" href="/legal">Legal notice</Link> page. Contact: {mail}.
      </p>

      <h2>What you buy</h2>
      <ul>
        <li>Days or weeks of access to a Windows PC that runs in the cloud, through our app for Mac and Windows.</li>
        <li>Your days start at your first connection and run in a row.</li>
        <li>We sell only to customers in the United States.</li>
        <li>Prices are in US dollars and shown at checkout before you pay. Payment is taken by Stripe when you order.</li>
        <li>The charge shows on your card statement as <strong>UNLOCKEDBROWSER</strong>.</li>
        <li>You must be 18 or older, or have permission from a parent or guardian who accepts these terms for you.</li>
      </ul>

      <h2>All sales are final: no refunds</h2>
      <ul>
        <li>
          <strong>Once you pay, your order is final.</strong> We don&apos;t give refunds, make exchanges or cancel orders, for any
          reason, including days you don&apos;t use or a change of mind.
        </li>
        <li>Days and weeks are consumable. They can&apos;t be exchanged for money.</li>
        <li>If we can&apos;t provide the service because of a problem on our side, we add the days you couldn&apos;t use to your pass.</li>
        <li>
          By ticking the box at checkout, you ask us to start right away (setting up and reserving your cloud PC). If a law
          that applies to you gives you a right that can&apos;t be waived, it applies only as far as that law requires.
        </li>
      </ul>

      <h2>Using it fairly</h2>
      <ul>
        <li>Don&apos;t share your account or password, or try to reverse-engineer the app or the service.</li>
        <li>Don&apos;t use {site.name} for anything illegal, to break the rules of an organisation you belong to, or to attack other systems.</li>
        <li>You&apos;re responsible for having licences for the software you install on your cloud PC.</li>
        <li>We can suspend an account that&apos;s being misused, without refund.</li>
      </ul>

      <h2>Chargebacks</h2>
      <p>
        If something&apos;s wrong, write to us first so we can fix it. If you dispute a valid payment with your bank, we&apos;ll send
        the bank your order and the terms you accepted, and we may suspend access while the dispute is open.
      </p>

      <h2>Your files</h2>
      <ul>
        <li>Keep copies of important files. We aren&apos;t responsible for files left on the cloud PC after your access ends.</li>
      </ul>

      <h2>Our responsibility</h2>
      <ul>
        <li>We work to keep the service running but can&apos;t promise it will never be interrupted, for example during maintenance or outages at our providers.</li>
        <li>
          As far as the law allows, our total liability for any claim is limited to the amount you paid for the order concerned, and we aren&apos;t liable
          for indirect losses such as lost data or income. This doesn&apos;t limit liability for gross negligence, intentional wrongdoing, or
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
