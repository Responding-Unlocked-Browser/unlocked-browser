import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { unsplash } from "@/components/brand/ad-scene";
import { site } from "@/lib/site";

/** Login/signup layout: Clerk form on the left, a student photo with one sentence on the right. */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" aria-label={`${site.name} home`} className="w-fit">
          <Logo markClassName="size-9" className="text-lg" />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative isolate hidden overflow-hidden bg-brand-navy lg:flex lg:flex-col lg:justify-end lg:p-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={unsplash("photo-1531545514256-b1400bc00f31", 1400)}
          alt="Students smiling at a laptop together"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: "35% 40%" }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/50 to-transparent" />
        <p className="max-w-md text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white">
          It&apos;s not a trick. It&apos;s a <span className="text-brand-yellow">window.</span>
        </p>
        <p className="mt-4 max-w-sm text-lg text-white/80">
          A real Windows 10 PC, in a window. Plug in the Key. Click Connect. Your Mac is welcome to watch.
        </p>
      </div>
    </div>
  );
}

/** Clerk appearance shared by SignIn / SignUp: our page has the heading, so Clerk's is hidden. */
export const clerkFormAppearance = {
  elements: {
    rootBox: { width: "100%" },
    cardBox: { width: "100%", maxWidth: "100%" },
    header: { display: "none" },
  },
} as const;
