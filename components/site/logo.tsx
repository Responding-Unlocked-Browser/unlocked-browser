import { useId } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { GLOBE_LAND_PATH } from "./globe-land";

/**
 * Responding Unlocked Browser mark: a realistic globe (deep-blue oceans, golden land, lit from the
 * top-left) with an open, polished-gold padlock resting on it.
 */
export function LogoMark({ className, title = site.name }: { className?: string; title?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const u = (n: string) => `url(#${id}-${n})`;
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={title} className={cn("size-8", className)}>
      <defs>
        <radialGradient id={`${id}-ocean`} cx=".36" cy=".32" r=".78">
          <stop offset="0" stopColor="#7FA3FF" />
          <stop offset=".35" stopColor="#2F5FEA" />
          <stop offset=".75" stopColor="#1A3CB0" />
          <stop offset="1" stopColor="#0A1A4F" />
        </radialGradient>
        <linearGradient id={`${id}-land`} x1=".2" y1="0" x2=".8" y2="1">
          <stop offset="0" stopColor="#FFF0A8" />
          <stop offset=".45" stopColor="#FFD43B" />
          <stop offset="1" stopColor="#D99A00" />
        </linearGradient>
        <radialGradient id={`${id}-shade`} cx=".34" cy=".3" r=".86">
          <stop offset=".5" stopColor="#0A1633" stopOpacity="0" />
          <stop offset=".82" stopColor="#0A1633" stopOpacity=".38" />
          <stop offset="1" stopColor="#060E22" stopOpacity=".72" />
        </radialGradient>
        <radialGradient id={`${id}-atmo`} cx=".5" cy=".5" r=".5">
          <stop offset=".84" stopColor="#6C95FF" stopOpacity="0" />
          <stop offset=".93" stopColor="#6C95FF" stopOpacity=".55" />
          <stop offset="1" stopColor="#6C95FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-spec`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3B8" />
          <stop offset=".3" stopColor="#FFD43B" />
          <stop offset=".75" stopColor="#E9A800" />
          <stop offset="1" stopColor="#B57F00" />
        </linearGradient>
        <linearGradient id={`${id}-goldEdge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".2" stopColor="#fff" stopOpacity="0" />
          <stop offset=".85" stopColor="#7A5200" stopOpacity="0" />
          <stop offset="1" stopColor="#7A5200" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8E9BB8" />
          <stop offset=".35" stopColor="#F4F7FF" />
          <stop offset=".6" stopColor="#B6C1DA" />
          <stop offset="1" stopColor="#6B7795" />
        </linearGradient>
        <clipPath id={`${id}-sphere`}>
          <circle cx="52" cy="52" r="44" />
        </clipPath>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* atmosphere halo */}
      <circle cx="52" cy="52" r="50" fill={u("atmo")} />

      {/* the globe */}
      <circle cx="52" cy="52" r="44" fill={u("ocean")} />
      <g clipPath={u("sphere")}>
        <path
          d={GLOBE_LAND_PATH}
          transform="translate(8 8) scale(0.88)"
          fill={u("land")}
          stroke="#B98500"
          strokeOpacity=".35"
          strokeWidth=".35"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="52" r="44" fill={u("shade")} />
        <ellipse cx="36" cy="30" rx="17" ry="11" fill={u("spec")} opacity=".5" transform="rotate(-28 36 30)" />
      </g>
      <circle cx="52" cy="52" r="43.6" fill="none" stroke="#BFD0FF" strokeOpacity=".5" strokeWidth=".8" />

      {/* padlock: soft shadow on the globe */}
      <ellipse cx="88" cy="106" rx="20" ry="5" fill="#060E22" opacity=".35" filter={u("blur")} />
      <ellipse cx="80" cy="74" rx="18" ry="12" fill="#060E22" opacity=".25" filter={u("blur")} />

      {/* open shackle: left leg out of the body, swung up */}
      <path d="M76 77V63.5a11 11 0 0 1 21.6-3" fill="none" stroke="#3A4560" strokeWidth="7.2" strokeLinecap="round" />
      <path d="M76 77V63.5a11 11 0 0 1 21.6-3" fill="none" stroke={u("steel")} strokeWidth="5.6" strokeLinecap="round" />

      {/* body */}
      <rect x="68" y="74" width="40" height="34" rx="8" fill={u("gold")} />
      <rect x="68" y="74" width="40" height="34" rx="8" fill={u("goldEdge")} />
      <rect x="68.6" y="74.6" width="38.8" height="32.8" rx="7.4" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1" />
      <path d="M72 80h32" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round" />
      {/* keyhole */}
      <circle cx="88" cy="89" r="4.4" fill="#0A1633" />
      <path d="M86 91.5h4l1.2 8.2h-6.4z" fill="#0A1633" />
      <circle cx="87" cy="88" r="1.2" fill="#fff" opacity=".25" />
    </svg>
  );
}

/** Flat single-colour version (currentColor) for engraving, tiny sizes and monochrome contexts. */
export function LogoGlyph({ className, title = site.name }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" role="img" aria-label={title} className={cn("size-8", className)}>
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="11" />
        <ellipse cx="14" cy="14" rx="4.6" ry="11" />
        <path d="M3.4 10.5h21.2M3.4 17.5h11" />
      </g>
      <rect x="16.5" y="18" width="12" height="10" rx="2.4" fill="currentColor" />
      <path d="M19.5 18v-3.2a3 3 0 0 1 5.8-1.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Mark + stacked wordmark. */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className="text-[0.48em] font-semibold uppercase tracking-[0.2em] text-brand-blue">{site.wordmark.top}</span>
        <span className="mt-0.5">{site.wordmark.bottom}</span>
      </span>
    </span>
  );
}

export default Logo;
