import { PrimaryButton } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { plans, studentPrice } from "@/lib/site";

const [day] = plans;

const DESKTOP_APPS = ["Photoshop", "SolidWorks", "MATLAB", "Excel"];

/** The product in one picture: the Key goes into your laptop, Windows shows up on its screen. */
function HeroDevice() {
  return (
    <div aria-hidden className="relative mx-auto mb-14 w-full max-w-xl xl:w-[110%] xl:max-w-none">
      <SuperKey
        shadow={false}
        className="absolute bottom-0 left-0 w-[31%] translate-y-[calc(51.8%-0.5rem)] sm:translate-y-[calc(51.8%-0.625rem)]"
      />
      <div className="relative ml-[25%]">
        {/* lid */}
        <div className="mx-[4%] rounded-t-[1.4rem] bg-brand-navy p-2 pb-2.5 shadow-[0_40px_70px_-45px_rgb(10_22_51/0.7)] sm:p-2.5 sm:pb-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-[linear-gradient(155deg,var(--brand-blue),var(--brand-sky))]">
            <div className="absolute inset-x-[7%] top-[9%] bottom-[21%] flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_18px_40px_-18px_rgb(10_22_51/0.6)]">
              <div className="flex items-center justify-between border-b border-border px-2.5 py-1.5 text-[9px] font-semibold text-brand-navy sm:text-[11px]">
                <span>Your Windows PC</span>
                <span className="flex items-center gap-1.5">
                  <i className="block h-px w-2 bg-brand-navy/50" />
                  <i className="block size-2 rounded-[2px] border border-brand-navy/50" />
                  <i className="block size-2 rounded-full bg-brand-navy/50" />
                </span>
              </div>
              <ul className="grid flex-1 grid-cols-4 content-center gap-x-1 p-2 sm:p-3">
                {DESKTOP_APPS.map((app, i) => (
                  <li key={app} className="flex flex-col items-center gap-1 text-center text-[8px] font-medium leading-tight text-brand-navy sm:text-[11px]">
                    <span
                      className={
                        "grid size-7 place-items-center rounded-md text-[11px] font-semibold sm:size-11 sm:rounded-xl sm:text-base " +
                        (i % 3 === 0 ? "bg-brand-blue text-white" : i % 3 === 1 ? "bg-brand-yellow text-brand-navy" : "bg-brand-ice text-brand-blue")
                      }
                    >
                      {app[0]}
                    </span>
                    {app}
                  </li>
                ))}
              </ul>
            </div>
            {/* taskbar */}
            <div className="absolute inset-x-0 bottom-0 flex h-[12%] items-center justify-center gap-1.5 bg-brand-navy/75">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={"block size-2 rounded-[3px] sm:size-3 " + (i === 0 ? "bg-brand-yellow" : "bg-white/70")} />
              ))}
            </div>
          </div>
        </div>
        {/* base: the Key's plug disappears into its left side */}
        <div className="relative h-4 rounded-b-2xl rounded-t-[3px] bg-[linear-gradient(#C3CDEA,#8F9DC4)] sm:h-5" />
      </div>
    </div>
  );
}

/** Block 1: what we sell, who it's for and what it costs, on one screen. */
export default function HeroSection() {
  return (
    <section className="w-full overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-balance text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl">
            The PC your classes require. <br className="hidden lg:inline" />
            <mark className="marker px-0!">Without buying one.</mark>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            SuperVM is a Windows PC in the cloud. Plug the SuperVM Key into your laptop, click Connect, and run
            Photoshop, SolidWorks, MATLAB and Office.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <PrimaryButton href="#pricing">Get your Key</PrimaryButton>
            <a
              href="#how-it-works"
              className="font-semibold text-brand-blue underline decoration-brand-blue/30 underline-offset-4 transition-colors hover:decoration-brand-blue"
            >
              See how it works
            </a>
          </div>
          <p className="text-muted-foreground">
            From <strong className="font-semibold text-foreground">${studentPrice(day.price)} a day</strong> with a school email. The
            Key ships free.
          </p>
        </div>
        <HeroDevice />
      </div>
    </section>
  );
}
