import { appGroups } from "@/lib/site";

/** Block 2: the problem we solve, who has it, and what runs in the Unlocked Browser. */
export default function AppsSection() {
  return (
    <section id="apps" className="w-full scroll-mt-24 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Your laptop is great. It&apos;s just not a <mark className="marker">Windows PC</mark>.
          </h2>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-white/75">
            A Linux laptop can&apos;t install it. A Mac needs a workaround. An eight-year-old laptop needs a nap. So we
            keep a real Windows 10 PC in a window on your desktop, with every app already inside. Suddenly, the software
            your classes insist on behaves exactly like the syllabus promised.
          </p>
        </div>

        <div>
          <dl className="border-t border-white/15">
            {appGroups.map(({ kind, apps }) => (
              <div key={kind} className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-6">
                <dt className="font-semibold text-brand-yellow">{kind}</dt>
                <dd className="text-xl font-medium sm:text-2xl">{apps}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
