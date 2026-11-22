import "react-isokit/styles.css";
import { ShieldCheck } from "lucide-react";
import SecurityKey from "@/components/ui/security-key";
import { site } from "@/lib/site";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-border bg-muted/30 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Your key is your login.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            The SuperVM Key is a USB drive with a unique, encrypted passkey. Plug it in once, it pairs to your
            computer, and from then on Windows is one click away.
          </p>
          <ol className="mt-10 space-y-7">
            {site.howItWorks.map((s) => (
              <li key={s.step} className="flex gap-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background font-mono text-sm font-semibold tabular-nums">
                  {String(s.step).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto w-full max-w-md">
          <SecurityKey />
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2" aria-label="Key security">
            {site.keyFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
