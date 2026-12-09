import Link from "next/link";
import { HomeIcon } from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { site } from "@/lib/site";

export function NotFound() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-5 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 40% at 50% 30%, rgba(108,149,255,0.22), transparent 70%), radial-gradient(35% 25% at 70% 75%, rgba(255,212,59,0.18), transparent 70%)",
        }}
      />
      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        <Link href="/" aria-label={`${site.name} home`} className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue">
          <LogoMark className="size-14" />
        </Link>

        <p className="mt-8 select-none bg-gradient-to-b from-brand-blue to-brand-navy bg-clip-text text-[7rem] font-semibold leading-none tracking-tighter text-transparent sm:text-[9rem]">
          404
        </p>

        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">This page doesn&apos;t exist.</h1>
        <p className="mt-3 max-w-md text-pretty text-muted-foreground">It might have moved, or the link has a typo.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <HomeIcon className="size-4" /> Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
