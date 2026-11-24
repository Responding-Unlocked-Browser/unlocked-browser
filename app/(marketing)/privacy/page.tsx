import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy | Responding Unlocked Browser" };

const mail = (
  <a className="text-brand-blue underline" href={`mailto:${site.email}`}>
    {site.email}
  </a>
);

// What we keep, why, on what legal basis (GDPR art. 6), and for how long.
const kept = [
  ["Account: name, email, profile picture (from Google or Apple sign-in)", "Run your account and let you sign in", "Contract", "Until you delete your account"],
  ["Orders: what you bought, price, email, shipping address, the terms you accepted", "Ship your Key, provide access, accounting, handle disputes", "Contract; legal obligation", "10 years (French accounting law)"],
  ["School email and whether it was verified", "Give the student price", "Contract", "1 year"],
  ["Your Key: its ID, status, the laptop it's paired to, connection times", "Make the Key work only for you, stop misuse", "Contract; legitimate interest", "Until 1 year after your access ends"],
  ["Emails you send us", "Answer you", "Legitimate interest", "3 years after the last message"],
  ["Site analytics: pages viewed, clicks in checkout, browser, device, approximate location (country/city)", "Improve the site", "Consent (cookies) or legitimate interest (cookieless)", "25 months"],
  ["Visit summaries in our private team chat: pages seen, time on site, country/city, device type", "See how the site is used", "Legitimate interest", "12 months"],
];

const notKept = [
  "Your full card number or security code: Stripe handles payments; we only see the last 4 digits and the card brand.",
  "Your passwords: sign-in is handled by Clerk, and your Key password stays on your Key.",
  "Your IP address: our hosting providers see it to deliver the site and keep it only briefly in their logs. We don't store it.",
  "Your screen, keystrokes, or what you do and browse inside your cloud PC: we don't record or monitor them.",
  "Your Google or Apple emails, files or contacts.",
  "Anything for advertising: no ad trackers, no selling or renting your data, no AI training on your data.",
];

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="November 22, 2026">
      <p>
        This page explains what {site.name} keeps about you, what we don&apos;t keep, and your rights. The data controller is{" "}
        {legal.owner || "the founder of " + site.name}, an individual business registered in France (see the{" "}
        <Link className="text-brand-blue underline" href="/legal">
          Legal notice
        </Link>
        ). Contact: {mail}.
      </p>

      <h2>What we keep</h2>
      <div className="-mx-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-2 py-2 font-semibold">Data</th>
              <th className="px-2 py-2 font-semibold">Why</th>
              <th className="px-2 py-2 font-semibold">Legal basis</th>
              <th className="px-2 py-2 font-semibold">How long</th>
            </tr>
          </thead>
          <tbody>
            {kept.map(([data, why, basis, time]) => (
              <tr key={data} className="border-b border-border/60 align-top">
                <td className="px-2 py-2">{data}</td>
                <td className="px-2 py-2">{why}</td>
                <td className="px-2 py-2">{basis}</td>
                <td className="px-2 py-2">{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Files you save on your cloud PC are stored only to provide the service and are deleted 30 days after your access ends.</p>

      <h2>What we don&apos;t keep</h2>
      <ul>
        {notKept.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 id="cookies">Cookies</h2>
      <ul>
        <li>Sign-in cookies (Clerk) and the student-discount cookie are needed for the site to work, so they don&apos;t need your consent.</li>
        <li>
          Analytics cookies (PostHog) are only set if you click Accept in the banner. If you don&apos;t, we count visits anonymously without cookies
          or storage on your device.
        </li>
        <li>Cookies last at most 13 months. To change your choice, clear this site&apos;s cookies and the banner comes back.</li>
      </ul>

      <h2>Google and Apple sign-in</h2>
      <ul>
        <li>If you sign in with Google or Apple, we receive only your name, email address and profile picture.</li>
        <li>We use them only to create your account and let you sign in. We don&apos;t access your email, files, contacts or any other Google or Apple data.</li>
        <li>We don&apos;t sell this data, share it for advertising, or use it to train AI or machine-learning models.</li>
        <li>Our use of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.</li>
        <li>You can remove our access at any time from your Google or Apple account settings, or ask us to delete your account.</li>
      </ul>

      <h2>Who helps us</h2>
      <p>These providers process data for us under contract, only to provide their service:</p>
      <ul>
        <li>Clerk (sign-in), Stripe (payments), Supabase (database), Resend (email), PostHog (analytics), Vercel (hosting), Discord (private team notifications; emails are masked).</li>
        <li>
          Some are in the United States. Transfers rely on the EU-US Data Privacy Framework or the European Commission&apos;s standard contractual
          clauses.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct, delete or export your data, object to or limit how we use it, withdraw consent, and give instructions for your
        data after your death. Write to {mail}; we answer within one month. If you&apos;re not satisfied, you can complain to the CNIL (
        <a className="text-brand-blue underline" href="https://www.cnil.fr">
          cnil.fr
        </a>
        ) or your local data protection authority.
      </p>
      <p>
        If you live in California, you have similar rights to know, delete and correct your data. We don&apos;t sell or share personal information
        as those terms are defined in California law.
      </p>

      <h2>Children</h2>
      <p>The service isn&apos;t for children under 13. Users under 18 need a parent or guardian&apos;s permission.</p>
    </LegalPage>
  );
}
