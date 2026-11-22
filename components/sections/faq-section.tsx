import { Plus } from "lucide-react";
import { Section, SectionHeading } from "@/components/brand/section-heading";
import { faq } from "@/lib/site";

export default function FaqSection() {
  return (
    <Section id="faq" tone="ice">
      <SectionHeading
        eyebrow="FAQ"
        title={
          <>
            Questions, answered with a <mark className="marker">straight face</mark>.
          </>
        }
        description="Officially, it's a Windows 10 PC in a window. Unofficially, you're already connecting dots."
      />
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
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">
        Inside the window is a real Windows 10 PC. LockDown Browser is a Windows app. That&apos;s the whole claim. The rest
        is implication.
      </p>
    </Section>
  );
}
