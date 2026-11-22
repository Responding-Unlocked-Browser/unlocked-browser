import { cn } from "@/lib/utils";

export const unsplash = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

/**
 * One "TV ad" frame: a full-bleed photo, a navy wash for contrast, and one big
 * plain sentence. Use a few of these in a row to tell the story.
 */
export function AdScene({
  id,
  image,
  imageAlt = "",
  kicker,
  title,
  body,
  align = "left",
  position = "center",
  children,
  className,
  priority = false,
}: {
  id?: string;
  /** Unsplash photo id, e.g. "photo-1522202176988-66273c2fd55f". */
  image: string;
  imageAlt?: string;
  /** Small yellow line above the title, e.g. "Step 1". */
  kicker?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "left" | "center";
  /** CSS object-position for the photo. */
  position?: string;
  /** Extra content under the text (buttons, the Key…). */
  children?: React.ReactNode;
  className?: string;
  priority?: boolean;
}) {
  const center = align === "center";
  return (
    <section id={id} className={cn("relative isolate flex min-h-[88svh] w-full scroll-mt-20 items-end overflow-hidden bg-brand-navy", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={unsplash(image)}
        alt={imageAlt}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: position }}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          center
            ? "bg-[radial-gradient(ellipse_at_center,rgb(10_22_51/0.55),rgb(10_22_51/0.85))]"
            : "bg-gradient-to-t from-brand-navy via-brand-navy/70 to-brand-navy/10 lg:bg-gradient-to-r lg:from-brand-navy/95 lg:via-brand-navy/60 lg:to-transparent",
        )}
      />
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 pb-16 pt-32 text-white sm:px-8 lg:pb-24",
          center ? "items-center text-center" : "items-start",
        )}
      >
        {kicker && <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-yellow">{kicker}</p>}
        <h2 className={cn("text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl", !center && "max-w-3xl")}>
          {title}
        </h2>
        {body && <p className={cn("text-pretty text-lg leading-relaxed text-white/80 sm:text-xl", center ? "max-w-2xl" : "max-w-xl")}>{body}</p>}
        {children}
      </div>
    </section>
  );
}

/** The two buttons used everywhere. */
export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-14 items-center rounded-full bg-brand-yellow px-8 text-base font-semibold text-brand-navy shadow-[0_10px_30px_-10px_rgb(255_212_59/0.6)] transition-colors hover:bg-brand-amber"
    >
      {children}
    </a>
  );
}

export function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-14 items-center rounded-full border border-white/40 px-7 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
    >
      {children}
    </a>
  );
}
