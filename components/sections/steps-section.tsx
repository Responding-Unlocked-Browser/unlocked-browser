import { site } from "@/lib/site";

/** Block 3: how it works, the three steps on one row. */
export default function StepsSection() {
  return (
    <section id="how-it-works" className="w-full scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">How it works</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {site.howItWorks.map(({ step, title, body }) => (
            <li key={step} className="flex flex-col gap-3 border-t-2 border-brand-navy pt-5">
              <span aria-hidden className="text-6xl font-semibold leading-none tracking-tight text-brand-blue">
                {step}
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
