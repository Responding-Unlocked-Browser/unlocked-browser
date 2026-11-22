import { useId } from "react";
import { cn } from "@/lib/utils";

export type KeyColorway = "midnight" | "sun";

export const keyColorways: Record<KeyColorway, { name: string; body: [string, string]; band: [string, string]; mark: string }> = {
  midnight: { name: "Midnight Blue", body: ["#2D5BF0", "#0A1633"], band: ["#FFE27A", "#F2B705"], mark: "#FFD43B" },
  sun: { name: "Sun Yellow", body: ["#FFE680", "#F2B705"], band: ["#3B66F2", "#0A1633"], mark: "#0A1633" },
};

type SuperKeyProps = {
  /** Body colour. Midnight is the default, like the product shot. */
  colorway?: KeyColorway;
  /** Gentle hover-float animation. */
  float?: boolean;
  /** Pulsing LED (the key is "awake"). */
  live?: boolean;
  /** Printed key ID on the band side. */
  keyId?: string;
  /** Soft floor shadow under the key. */
  shadow?: boolean;
  className?: string;
  title?: string;
};

/**
 * The Key, the hero object of the Responding Unlocked Browser brand. A USB-C flash drive with a
 * yellow band, the globe-and-padlock mark, a status LED and a lanyard loop.
 * Pure SVG: scales to any width, no assets.
 */
export function SuperKey({
  colorway = "midnight",
  float = false,
  live = true,
  keyId = "RUB-4F2A-91C7",
  shadow = true,
  className,
  title = "The Responding Unlocked Browser Key",
}: SuperKeyProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = keyColorways[colorway];
  const markInk = c.mark;

  return (
    <svg
      viewBox="0 0 360 170"
      role="img"
      aria-label={title}
      className={cn("h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={c.body[0]} />
          <stop offset="1" stopColor={c.body[1]} />
        </linearGradient>
        <linearGradient id={`${id}-band`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.band[0]} />
          <stop offset="1" stopColor={c.band[1]} />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F6FB" />
          <stop offset=".5" stopColor="#B9C1D6" />
          <stop offset="1" stopColor="#E6EAF4" />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#0A1633" stopOpacity=".35" />
          <stop offset="1" stopColor="#0A1633" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <clipPath id={`${id}-clip`}>
          <rect x="24" y="40" width="250" height="84" rx="30" />
        </clipPath>
        <mask id={`${id}-hole`}>
          <rect x="0" y="0" width="360" height="170" fill="#fff" />
          <circle cx="56" cy="82" r="10" fill="#000" />
        </mask>
      </defs>

      {shadow && <ellipse cx="168" cy="156" rx="150" ry="10" fill={`url(#${id}-shadow)`} />}

      <g className={float ? "key-float" : undefined} style={{ transformOrigin: "180px 82px" }}>
        {/* USB-C plug */}
        <rect x="266" y="64" width="54" height="36" rx="9" fill={`url(#${id}-metal)`} />
        <rect x="282" y="76" width="30" height="12" rx="6" fill="#0A1633" opacity=".85" />
        <rect x="288" y="80.5" width="18" height="3" rx="1.5" fill="#B9C1D6" />

        {/* body */}
        <g mask={`url(#${id}-hole)`}>
          <rect x="24" y="40" width="250" height="84" rx="30" fill={`url(#${id}-body)`} />
          <g clipPath={`url(#${id}-clip)`}>
            {/* yellow band */}
            <rect x="224" y="36" width="30" height="92" fill={`url(#${id}-band)`} />
            <rect x="224" y="36" width="2" height="92" fill="#000" opacity=".12" />
            <rect x="252" y="36" width="2" height="92" fill="#fff" opacity=".25" />
            {/* gloss */}
            <path d="M24 40h250v26c-60 10-170 10-250 0z" fill={`url(#${id}-gloss)`} />
          </g>
          <rect x="24.5" y="40.5" width="249" height="83" rx="29.5" fill="none" stroke="#fff" strokeOpacity=".18" />
        </g>
        {/* lanyard hole rim */}
        <circle cx="56" cy="82" r="10" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />

        {/* globe + unlocked padlock mark */}
        <g transform="translate(86 62) scale(1.25)" stroke={markInk} fill="none" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="14" cy="14" r="11" />
          <ellipse cx="14" cy="14" rx="4.6" ry="11" />
          <path d="M3.4 10.5h21.2M3.4 17.5h11" />
          <rect x="16.5" y="18" width="12" height="10" rx="2.4" fill={markInk} stroke="none" />
          <path d="M19.5 18v-3.2a3 3 0 0 1 5.8-1.1" strokeWidth="1.8" />
        </g>
        <text x="132" y="86" fontSize="14" fontWeight="700" letterSpacing="3" fill={markInk} fontFamily="var(--font-sans), ui-sans-serif, system-ui">
          UNLOCKED
        </text>
        <text x="133" y="102" fontSize="7.5" letterSpacing="1.4" fill={markInk} opacity=".7" fontFamily="ui-monospace, Menlo, monospace">
          {keyId}
        </text>

        {/* status LED on the band */}
        <circle cx="239" cy="82" r="5" fill="#0A1633" opacity=".35" />
        {live && <circle className="key-led" cx="239" cy="82" r="7" fill="#6C95FF" filter={`url(#${id}-glow)`} />}
        <circle className={live ? "key-led" : undefined} cx="239" cy="82" r="3.2" fill={live ? "#BFD0FF" : "#53618A"} />
      </g>
    </svg>
  );
}

export default SuperKey;
