import { cn } from "@/lib/utils";

/**
 * The one section heading used across the site.
 * Wrap the key word of the title in <mark className="marker"> for the yellow highlight.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "default",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  /** "inverse" for headings on navy/blue backgrounds. */
  tone?: "default" | "inverse";
  className?: string;
}) {
  const inverse = tone === "inverse";
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start text-left", className)}>
      {eyebrow && <p className={cn("text-sm font-semibold", inverse ? "text-brand-yellow" : "text-brand-blue")}>{eyebrow}</p>}
      <h2 className={cn("text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl", inverse ? "text-white" : "text-foreground")}>
        {title}
      </h2>
      {description && (
        <p className={cn("text-pretty text-lg leading-relaxed", inverse ? "text-white/70" : "text-muted-foreground")}>{description}</p>
      )}
    </div>
  );
}

/** Standard section wrapper: consistent vertical rhythm and width. */
export function Section({
  id,
  children,
  className,
  tone = "default",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** default = page bg, ice = pale blue band, navy = dark brand band */
  tone?: "default" | "ice" | "navy";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32",
        tone === "ice" && "bg-brand-ice/60 dark:bg-white/[0.03]",
        tone === "navy" && "bg-brand-navy text-white",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
