import { appGroups, site } from "@/lib/site";

/** Block 2: the problem we solve, who has it, and what runs on SuperVM. */
export default function AppsSection() {
  const { os, cpu, ram, storage } = site.specs;
  return (
    <section id="apps" className="w-full scroll-mt-24 bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Your classes need software your laptop can&apos;t run.
          </h2>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-white/75">
            A Chromebook can&apos;t install it. Some of it, like SolidWorks, doesn&apos;t exist for Mac. An older laptop is too
            slow for it. SuperVM runs it on a Windows PC in the cloud, and your laptop shows the screen.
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
          <p className="mt-6 text-white/60">
            Every SuperVM is a {os} PC with {cpu}, {ram}, {storage} storage and a GPU.
          </p>
        </div>
      </div>
    </section>
  );
}
