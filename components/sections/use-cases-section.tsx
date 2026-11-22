import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { site } from "@/lib/site";

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="w-full bg-[#E7E8EA] text-[#141414]">
      <div className="mx-auto max-w-[1180px] px-5 pt-24 pb-6 sm:px-10">
        <p className="text-sm font-medium tracking-[0.18em] text-[#3B3F48] uppercase">Use cases</p>
        <h2 className="mt-3 text-[clamp(36px,6vw,80px)] leading-[0.95] font-semibold tracking-[-0.04em]">Who plugs in</h2>
        <p className="mt-4 max-w-xl text-base text-[#3B3F48] sm:text-lg">
          One {site.name} Key, paired to your computer, one click into Windows. Here&apos;s who uses it.
        </p>
      </div>
      <ProjectDeck />
    </section>
  );
}
