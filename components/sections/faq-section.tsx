import { Plus } from "lucide-react";
import { Section, SectionHeading } from "@/components/brand/section-heading";
import { faq } from "@/lib/site";

export default function FaqSection() {
  return (
    <Section id="faq" tone="ice">
      <SectionHeading eyebrow="FAQ" title="Questions" description="Including the one you came here to ask. Draw your own conclusions." />
      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {faq.map(({ q, a }) => (
          <details key={q} className="group rounded-2xl border border-border bg-card px-6 py-5 open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="size-5 shrink-0 text-brand-blue transition-transform group-open:rotate-45" aria-hidden />
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
