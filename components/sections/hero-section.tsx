import { Lock, Search } from "lucide-react";
import { PrimaryButton } from "@/components/brand/ad-scene";
import { SuperKey } from "@/components/brand/super-key";
import { LogoGlyph } from "@/components/site/logo";
import { plans, studentPrice } from "@/lib/site";

const [day] = plans;

const DESKTOP_APPS = ["LockDown Browser", "Photoshop", "SolidWorks", "Excel"];

/** The four-pane Windows mark, used as the Start button, the OS badge and the wallpaper. */
function WindowsMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={className} fill="currentColor">
      <path d="M0 3.2 8.6 1.9v7.8H0zM9.7 1.75 20 0v9.7H9.7zM0 10.8h8.6v7.8L0 17.2zM9.7 10.8H20V20l-10.3-1.6z" />
    </svg>
  );
}

/**
 * The product in one picture: the Key goes into your laptop, a browser window opens on your desktop,
 * and inside that window is a whole Windows 10 PC. The Notes window behind it is the point: the rest
 * of your desktop is still there. Screenshots and window switching are for the viewer to work out.
 */
function HeroDevice() {
  return (
    <div aria-hidden className="relative mx-auto mb-14 w-full max-w-xl xl:w-[110%] xl:max-w-none">
      <SuperKey
        shadow={false}
        className="absolute bottom-0 left-0 w-[31%] translate-y-[calc(51.8%-0.5rem)] sm:translate-y-[calc(51.8%-0.625rem)]"
      />
      <div className="relative ml-[25%]">
        {/* lid / your desktop */}
        <div className="mx-[4%] rounded-t-[1.4rem] bg-brand-navy p-2 pb-2.5 shadow-[0_40px_70px_-45px_rgb(10_22_51/0.7)] sm:p-2.5 sm:pb-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-[linear-gradient(155deg,var(--brand-blue),var(--brand-sky))]">
            <div aria-hidden className="absolute -right-[16%] -top-[30%] size-[78%] rounded-full bg-brand-yellow/20 blur-2xl" />
            <div aria-hidden className="absolute -bottom-[30%] -left-[20%] size-[70%] rounded-full bg-brand-blue/40 blur-2xl" />

            {/* another app, still open on your desktop */}
            <div className="absolute right-[4%] top-[26%] h-[50%] w-[29%] overflow-hidden rounded-md border border-white/30 bg-white/90 shadow-[0_16px_30px_-20px_rgb(10_22_51/0.6)]">
              <div className="flex h-[16%] items-center gap-1 border-b border-brand-navy/10 bg-brand-ice px-1.5">
                <span className="size-1 rounded-full bg-brand-navy/30" />
                <span className="size-1 rounded-full bg-brand-navy/30" />
                <span className="size-1 rounded-full bg-brand-navy/30" />
                <span className="ml-1 truncate text-[5px] font-semibold text-brand-navy/70 sm:text-[7px]">Notes</span>
              </div>
              <div className="space-y-1 p-1.5 sm:space-y-1.5 sm:p-2">
                <i className="block h-[3px] w-full rounded bg-brand-navy/15" />
                <i className="block h-[3px] w-4/5 rounded bg-brand-navy/15" />
                <i className="block h-[3px] w-full rounded bg-brand-navy/10" />
                <i className="block h-[3px] w-3/5 rounded bg-brand-navy/10" />
                <i className="block h-[3px] w-4/5 rounded bg-brand-navy/10" />
              </div>
            </div>

            {/* the product: a browser window with a whole PC inside */}
            <div className="absolute left-[4%] top-[5%] z-10 flex h-[72%] w-[64%] flex-col overflow-hidden rounded-lg border border-white/40 bg-white shadow-[0_20px_45px_-20px_rgb(10_22_51/0.75)]">
              {/* tabs + window controls */}
              <div className="flex h-[15%] min-h-3 items-end gap-1 overflow-hidden bg-brand-ice px-1 pt-0.5 sm:px-1.5 sm:pt-1">
                <div className="flex h-[88%] min-w-0 flex-1 items-center gap-1 rounded-t-md bg-white px-1 text-[6px] font-semibold text-brand-navy sm:px-1.5 sm:text-[8px]">
                  <LogoGlyph className="size-2 shrink-0 sm:size-3" />
                  <span className="truncate">Windows 10</span>
                  <span className="ml-auto shrink-0 text-brand-navy/35">×</span>
                </div>
                <span className="grid size-2.5 shrink-0 place-items-center pb-0.5 text-[7px] leading-none text-brand-navy/45 sm:size-4 sm:text-[10px]">+</span>
                <span className="ml-auto flex shrink-0 items-center gap-0.5 self-start pb-0.5 pr-0.5 text-brand-navy/40 sm:gap-1 sm:pb-1">
                  <i className="block h-px w-1 bg-current sm:w-2" />
                  <i className="block size-1 border border-current sm:size-1.5" />
                  <i className="block text-[6px] leading-none sm:text-[8px]">×</i>
                </span>
              </div>
              {/* address bar */}
              <div className="flex h-[12%] min-h-[9px] items-center gap-1 border-y border-brand-navy/10 bg-white px-1 sm:px-1.5">
                <span className="text-[5px] text-brand-navy/40 sm:text-[8px]">←</span>
                <span className="text-[5px] text-brand-navy/40 sm:text-[8px]">→</span>
                <div className="ml-0.5 flex min-w-0 flex-1 items-center gap-0.5 rounded-full bg-brand-ice px-1 py-0.5 text-[4px] font-medium text-brand-navy/60 sm:ml-1 sm:gap-1 sm:px-1.5 sm:text-[7px]">
                  <Lock className="size-1 shrink-0 text-brand-navy/45 sm:size-2" strokeWidth={2.5} />
                  <span className="truncate">respondingunlockedbrowser.com</span>
                </div>
              </div>
              {/* the Windows 10 PC, inside the browser window */}
              <div className="relative flex-1 overflow-hidden bg-[linear-gradient(155deg,#2F63F2,var(--brand-navy))]">
                <div aria-hidden className="absolute -right-[12%] -top-[28%] size-[65%] rounded-full bg-brand-sky/30 blur-2xl" />
                <WindowsMark className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 text-white/10" />
                <ul className="relative grid grid-cols-2 gap-x-2 gap-y-1 p-1.5 sm:grid-cols-4 sm:gap-x-1 sm:gap-y-3 sm:p-3">
                  {DESKTOP_APPS.map((app, i) => (
                    <li key={app} className="flex flex-col items-center gap-0.5 text-center text-[4px] font-medium leading-tight text-white/90 sm:text-[8px]">
                      <span
                        className={
                          "grid size-3.5 place-items-center rounded-[2px] text-[5px] font-semibold sm:size-6 sm:rounded sm:text-[9px] " +
                          (i % 3 === 0 ? "bg-brand-yellow text-brand-navy" : i % 3 === 1 ? "bg-white text-brand-blue" : "bg-brand-sky text-brand-navy")
                        }
                      >
                        {app[0]}
                      </span>
                      <span className="hidden sm:block">{app}</span>
                    </li>
                  ))}
                </ul>
                <div className="absolute bottom-[16%] right-2 hidden items-center gap-1 rounded-[3px] bg-brand-navy/40 px-1.5 py-1 text-[8px] font-semibold text-white/90 backdrop-blur-sm sm:flex">
                  <WindowsMark className="size-2.5" />
                  Windows 10 Pro
                </div>
                {/* Windows 10 taskbar: left aligned, with the logo and a search box */}
                <div className="absolute inset-x-0 bottom-0 flex h-[14%] min-h-2 items-center gap-1 bg-brand-navy/90 px-1 backdrop-blur-sm sm:gap-1.5 sm:px-2">
                  <WindowsMark className="size-1.5 shrink-0 text-white sm:size-2.5" />
                  <div className="flex h-1/2 min-w-0 max-w-24 flex-1 items-center gap-0.5 rounded-[1px] bg-white/15 px-0.5 text-white/60 sm:gap-1 sm:rounded-sm sm:px-1">
                    <Search className="size-1 shrink-0 sm:size-1.5" />
                    <span className="hidden truncate text-[5px] sm:inline">Search the web and Windows</span>
                  </div>
                  <span className="hidden shrink-0 items-center sm:flex">
                    <i className="block size-1 border border-white/60 sm:size-1.5" />
                    <i className="-ml-0.5 block size-1 border border-white/60 sm:size-1.5" />
                  </span>
                  {[0, 1, 2].map((i) => (
                    <i
                      key={i}
                      className={
                        "block size-1 rounded-[1px] sm:size-2 " +
                        (i === 0 ? "bg-brand-yellow" : i === 1 ? "bg-brand-sky/80" : "bg-white/60")
                      }
                    />
                  ))}
                  <span className="ml-auto hidden text-[5px] font-medium tabular-nums text-white/75 sm:block sm:text-[6px]">
                    11:58 PM
                  </span>
                </div>
              </div>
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
            <span className="block">Your exam needs Windows.</span>
            <span className="block">Your laptop doesn&apos;t have it.</span>
            <span className="block">
              <mark className="marker px-0!">We do.</mark>
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Plug the Key into your Mac or Linux laptop, click Connect, and a whole Windows 10 PC opens in a window on
            your desktop. LockDown Browser, Photoshop, Office, all inside. The window sits on your desktop like any
            other app: not full screen, not a takeover, so your desktop stays yours. One click. No installs. No
            borrowing your roommate&apos;s gaming laptop.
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
            Key and shipping are included.
          </p>
        </div>
        <HeroDevice />
      </div>
    </section>
  );
}
