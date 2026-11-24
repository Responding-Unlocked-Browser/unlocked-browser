import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { title: "Legal notice | Responding Unlocked Browser" };

const onRequest = <span className="text-muted-foreground">available on request</span>;

// Mentions légales (French LCEN art. 6).
export default function LegalNoticePage() {
  const rows: [string, React.ReactNode][] = [
    ["Business", `${site.name} (trade name)`],
    ["Owner and publisher", legal.owner || onRequest],
    ["Legal form", legal.status],
    ...(legal.siret ? ([["SIRET", legal.siret]] as [string, React.ReactNode][]) : []),
    ["Address", legal.address || onRequest],
    ["Email", <a key="e" className="text-brand-blue underline" href={`mailto:${site.email}`}>{site.email}</a>],
    ["Phone", legal.phone || onRequest],
    ...(legal.vat ? ([["VAT", legal.vat]] as [string, React.ReactNode][]) : []),
    ["Hosting", legal.host],
  ];
  return (
    <LegalPage title="Legal notice" updated="November 23, 2026">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[180px_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-semibold">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p>Mentions légales : {site.name} est édité par une entreprise individuelle immatriculée en France.</p>
    </LegalPage>
  );
}
