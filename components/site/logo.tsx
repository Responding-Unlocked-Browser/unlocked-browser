import { cn } from "@/lib/utils";

/** SuperVM mark: a globe with an unlocked padlock on it. Uses currentColor. */
export function LogoMark({ className, title = "SuperVM" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" role="img" aria-label={title} className={cn("size-8", className)}>
      {/* globe */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="11" />
        <ellipse cx="14" cy="14" rx="4.6" ry="11" />
        <path d="M3.4 10.5h21.2M3.4 17.5h11" />
      </g>
      {/* unlocked padlock, overlapping the lower-right of the globe */}
      <g>
        <rect x="16.5" y="18" width="12" height="10" rx="2.4" fill="currentColor" />
        <path
          d="M19.5 18v-3.2a3 3 0 0 1 5.8-1.1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="22.4" r="1.3" className="fill-background" />
        <path d="M22.5 23.2v1.9" strokeWidth="1.4" strokeLinecap="round" className="stroke-background" />
      </g>
    </svg>
  );
}

/** Mark + wordmark. */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <LogoMark className={markClassName} />
      <span>SuperVM</span>
    </span>
  );
}

export default Logo;
