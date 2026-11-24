import Link from "next/link";
import { ArrowRight, HomeIcon } from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { SuperKey } from "@/components/brand/super-key";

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
        <Link href="/" aria-label="Responding Unlocked Browser home" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue">
          <LogoMark className="size-14" />
        </Link>

        <p className="mt-8 select-none bg-gradient-to-b from-brand-blue to-brand-navy bg-clip-text text-[7rem] font-semibold leading-none tracking-tighter text-transparent sm:text-[9rem]">
          404
        </p>

        <div className="-mt-2 w-full max-w-xs opacity-80">
          <SuperKey live={false} keyId="RUB-0000-0404" title="A Unlocked Key with nothing on it" />
        </div>

        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          This page isn&apos;t on your <mark className="marker">Key</mark>.
        </h1>
        <p className="mt-3 max-w-md text-pretty text-muted-foreground">
          It might have moved, or the link has a typo. The exam PC is still in the datacenter, pretending not to know
          you.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <HomeIcon className="size-4" /> Back home
          </Link>
          <Link
            href="/features"
            className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-card px-6 py-3 font-semibold text-brand-navy transition-colors hover:border-brand-blue/40 hover:bg-brand-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            See what the Key does <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
