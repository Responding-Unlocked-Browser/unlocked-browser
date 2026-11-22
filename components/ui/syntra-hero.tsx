'use client'

/**
 * SuperVM hero, remixed from the "syntra" isometric core hero block.
 * The SuperVM Key floats at the centre of two orbit rings, with crystal beads and
 * the apps students run (from `apps`) riding the inner orbit over an isometric floor grid.
 */

import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { ComponentType, PointerEvent as ReactPointerEvent, ReactNode, SVGProps } from 'react'
import Link from 'next/link'
import {
  LazyMotion,
  domAnimation,
  m,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'motion/react'
import type { MotionValue } from 'motion/react'
import {
  ArrowRight,
  Clapperboard,
  GraduationCap,
  LayoutGrid,
  MousePointerClick,
  PackageCheck,
  Pickaxe,
  ShieldCheck,
  Sparkles,
  Brush
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { apps, site } from '@/lib/site'
import { SuperKey } from '@/components/brand/super-key'

// Block stylesheet, scoped to .n3-root. Palette: brand blue + yellow only (docs/brand.md).
const BLOCK_CSS = `
.n3-root {
  --color-n3-page: var(--background);
  --color-n3-ink: #0A1633;
  --color-n3-grey: #53618A;
  --color-n3-line: #DCE4FA;
  --color-n3-grid: #B4C3EE;
  --color-n3-accent: #1F4FE0;
  --color-n3-card: rgb(255 255 255 / 0.86);
  --color-n3-solid: #FFFFFF;
  --n3-gutter: 20px;
  --n3-nav-space: 80px;
}

@media (min-width: 640px) { .n3-root { --n3-gutter: 32px; } }
@media (min-width: 1024px) { .n3-root { --n3-gutter: 56px; --n3-nav-space: 96px; } }

.n3-frame { padding-left: var(--n3-gutter); padding-right: var(--n3-gutter); }
.n3-hero { min-height: calc(100dvh - var(--n3-nav-space)); }
@media (max-width: 1023px) { .n3-hero { min-height: 0; } }

/* ---------- Type ---------- */
.n3-h1 {
  font-size: clamp(2.75rem, 1.2rem + 4.2vw, 5rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
}

/* ---------- Background ---------- */
.n3-bg {
  background:
    radial-gradient(ellipse 60% 70% at 74% 52%, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0) 70%),
    radial-gradient(ellipse 34% 38% at 76% 50%, rgb(255 212 59 / 0.16) 0%, rgb(255 212 59 / 0) 70%),
    radial-gradient(ellipse 48% 52% at 78% 60%, rgb(31 79 224 / 0.08) 0%, rgb(31 79 224 / 0) 70%),
    radial-gradient(ellipse 50% 40% at 100% 0%, rgb(234 240 255 / 0.9) 0%, rgb(234 240 255 / 0) 70%),
    var(--color-n3-page);
}

.n3-halo {
  border-radius: 9999px;
  background: radial-gradient(closest-side, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0));
}

.n3-key-glow {
  border-radius: 9999px;
  background:
    radial-gradient(closest-side, rgb(255 212 59 / 0.38), rgb(255 212 59 / 0) 70%),
    radial-gradient(closest-side, rgb(108 149 255 / 0.25), rgb(108 149 255 / 0));
  filter: blur(6px);
}

.n3-glass { opacity: 0.4; }

.n3-floor,
.n3-floor-lit {
  --n3-floor-area: radial-gradient(ellipse 75% 80% at 72% 70%, #000 20%, transparent 100%);
  --n3-floor-edges:
    linear-gradient(to left, transparent 0%, #000 22%), linear-gradient(to top, transparent 0%, #000 28%);
  -webkit-mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
.n3-floor { opacity: 0.45; }

.n3-floor-spot {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 400ms ease;
  will-change: transform, opacity;
  -webkit-mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
}
.n3-floor-lit { position: absolute; top: 0; left: 0; will-change: transform; }
[data-spot='on'] > .n3-floor-spot { opacity: 0.7; }

@media (max-width: 1023px) {
  .n3-floor,
  .n3-floor-lit { --n3-floor-area: radial-gradient(ellipse 90% 60% at 50% 75%, #000 20%, transparent 100%); }
}

.n3-fade-edge {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%);
  mask-image: linear-gradient(to right, transparent 0%, #000 14%);
}
@media (max-width: 1023px) { .n3-fade-edge { -webkit-mask-image: none; mask-image: none; } }

/* ---------- Label flip ---------- */
.n3-flip { perspective: 600px; }
.n3-flip-box {
  --d: 0.75em;
  display: inline-grid;
  transform-style: preserve-3d;
  transform: translateZ(calc(var(--d) * -1)) rotateX(0deg);
  transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
}
.n3-flip-face {
  grid-area: 1 / 1;
  display: inline-flex;
  height: 1.5em;
  align-items: center;
  justify-content: center;
  line-height: 1.5em;
  backface-visibility: hidden;
  transform: translateZ(var(--d));
}
.n3-flip-back { transform: rotateX(-90deg) translateZ(var(--d)); }
.n3-flip:hover .n3-flip-box,
.n3-flip:focus-visible .n3-flip-box { transform: translateZ(calc(var(--d) * -1)) rotateX(90deg); }

@media (prefers-reduced-motion: reduce) {
  .n3-flip-box { transition: none; }
  .n3-flip:hover .n3-flip-box,
  .n3-flip:focus-visible .n3-flip-box { transform: translateZ(calc(var(--d) * -1)); }
}

.n3-dot { box-shadow: 0 0 0 4px rgb(255 212 59 / 0.3); }

/* ---------- Intro ---------- */
.n3-rise { animation: n3-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.n3-enter { animation: n3-enter 1100ms cubic-bezier(0.22, 1, 0.36, 1) 250ms backwards; }
@keyframes n3-rise { from { opacity: 0; translate: 0 18px; } }
@keyframes n3-enter { from { opacity: 0; scale: 0.97; } }

/* ---------- Pad pulse ---------- */
@keyframes n3-pad { from { opacity: 0.55; } to { opacity: 1; } }
.n3-pad-pulse { animation: n3-pad 3.6s ease-in-out infinite alternate; }

@media (prefers-reduced-motion: reduce) {
  .n3-rise, .n3-enter, .n3-pad-pulse { animation: none; }
}

/* ---------- App chips ---------- */
.n3-chip {
  border: 1px solid var(--color-n3-line);
  background: var(--color-n3-card);
  box-shadow: 0 1px 2px rgb(10 22 51 / 0.05), 0 12px 28px -14px rgb(31 79 224 / 0.35), inset 0 1px 0 rgb(255 255 255 / 0.9);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
`

// ───── geometry (1000 × 1000 artboard) ─────
const CX = 500
const CY = 500
const RING_FLATTEN = 0.57
const RING_RX = [400, 530] as const

type Point = [number, number]

const round = (n: number) => Math.round(n * 100) / 100

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180
  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))]
}

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`
}

// ───── config ─────
export const COPY = {
  eyebrow: 'Cloud Windows PC + USB Key',
  headlineLead: 'Windows on',
  accentWord: 'any laptop',
  body: site.description,
  primaryCta: { label: 'Get your Key', href: '/#pricing' },
  secondaryCta: { label: 'How it works', href: '/#how-it-works' }
}

const METRICS = [
  { value: 'Mac, Chromebook, Linux', label: 'Works on your laptop', icon: LayoutGrid },
  { value: 'USB Key included', label: 'Ships free in 2–4 days', icon: PackageCheck },
  { value: 'One click', label: 'To open Windows', icon: MousePointerClick }
] as const

const MOTION = {
  tiltDegrees: 4,
  ringParallax: 12,
  backdropParallax: 5,
  orbitSeconds: [70, 95] as const
}

const ARTBOARD = 1000

// The apps riding the inner orbit. Names come from `apps`; icons are lucide stand-ins, not brand marks.
type ChipIcon = ComponentType<{ className?: string; strokeWidth?: number }>
const CHIP_ICONS: Record<string, { icon: ChipIcon; tone: 'blue' | 'yellow' }> = {
  Canvas: { icon: GraduationCap, tone: 'blue' },
  'LockDown Browser': { icon: ShieldCheck, tone: 'yellow' },
  Minecraft: { icon: Pickaxe, tone: 'blue' },
  Photoshop: { icon: Brush, tone: 'yellow' },
  'Premiere Pro': { icon: Clapperboard, tone: 'blue' }
}

const CHIPS = apps
  .filter(app => app.name in CHIP_ICONS)
  .map((app, i, list) => ({ name: app.name, kind: app.kind, start: -70 + (360 / list.length) * i, ...CHIP_ICONS[app.name] }))

// ───── backdrop ─────
const NODES: [number, number][] = [
  [118, 132],
  [318, 82],
  [690, 96],
  [884, 188],
  [936, 470],
  [70, 512],
  [150, 858],
  [850, 846]
]

const DepthBackdrop = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
    <defs>
      <linearGradient id='n3-glass-fill' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#fff' stopOpacity='0.75' />
        <stop offset='1' stopColor='#EAF0FF' stopOpacity='0.15' />
      </linearGradient>
    </defs>
    <g className='n3-glass' fill='url(#n3-glass-fill)' stroke='#C9D6FA' strokeWidth='1'>
      <rect width='290' height='250' rx='22' transform='matrix(0.866 -0.5 0 1 232 300)' />
      <rect width='290' height='250' rx='22' transform='matrix(0.866 0.5 0 1 520 150)' />
    </g>
    <g style={{ fill: 'var(--color-n3-solid)', stroke: 'var(--color-n3-grid)' }} strokeWidth='1'>
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity='0.85' />
      ))}
    </g>
  </svg>
)

const DOTS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180
  const r = 160 + ((i * 53) % 340)
  return [round(CX + r * Math.cos(a) * 1.02), round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6), 0.8 + (i % 3) * 0.5] as const
})

const TechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => {
  const stop = (offset: number, opacity: number) => (
    <stop offset={offset} style={{ stopColor: 'var(--color-n3-grid)', stopOpacity: opacity }} />
  )
  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <linearGradient id='n3-axis-v' x1='0' y1='0' x2='0' y2='1'>
          {stop(0, 0)}
          {stop(0.5, 0.5)}
          {stop(1, 0)}
        </linearGradient>
        <linearGradient id='n3-axis-h' x1='0' y1='0' x2='1' y2='0'>
          {stop(0, 0)}
          {stop(0.5, 0.75)}
          {stop(1, 0)}
        </linearGradient>
      </defs>
      <rect x={CX - 0.5} y='110' width='1' height='780' fill='url(#n3-axis-v)' />
      <rect x='70' y={CY - 0.5} width='860' height='1' fill='url(#n3-axis-h)' />
      <g style={{ fill: 'var(--color-n3-grid)' }}>
        {DOTS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
        ))}
      </g>
      <g style={{ stroke: 'var(--color-n3-grid)' }} strokeWidth='1' opacity='0.6'>
        {(
          [
            [212, 292],
            [790, 690],
            [860, 430],
            [150, 560]
          ] as const
        ).map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
        ))}
      </g>
    </svg>
  )
}

// ───── orbits + beads ─────
const OrbitalSystem = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
    <g fill='none' style={{ stroke: 'var(--color-n3-grid)' }} strokeWidth='1'>
      <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity='0.9' />
      <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity='0.6' strokeDasharray='2 7' />
    </g>
  </svg>
)

type Bead = { ring: 0 | 1; angle: number; size: number }

const BEADS: Bead[] = [
  // Inner-ring beads sit between the app chips (chips start at -70° + 72° steps).
  { ring: 0, angle: 38, size: 6 },
  { ring: 0, angle: 182, size: 5 },
  { ring: 0, angle: 254, size: 7 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 }
]

// Blue crystals on the inner orbit, yellow on the outer.
const CRYSTAL_TONES = {
  blue: { light: '#EAF0FF', mid: '#6C95FF', deep: '#1F4FE0', rim: '#0A1633', halo: '#6C95FF' },
  yellow: { light: '#FFF5CC', mid: '#FFD43B', deep: '#F2B705', rim: '#8A6A00', halo: '#FFD43B' }
} as const
type CrystalTone = keyof typeof CRYSTAL_TONES

const CrystalDefs = () => (
  <>
    {(Object.keys(CRYSTAL_TONES) as CrystalTone[]).map(tone => {
      const c = CRYSTAL_TONES[tone]
      return (
        <g key={tone}>
          <linearGradient id={`n3-crystal-body-${tone}`} x1='0.15' y1='0.1' x2='0.85' y2='0.95'>
            <stop offset='0' stopColor={c.light} stopOpacity='0.95' />
            <stop offset='0.5' stopColor={c.mid} stopOpacity='0.9' />
            <stop offset='1' stopColor={c.deep} stopOpacity='0.95' />
          </linearGradient>
          <linearGradient id={`n3-crystal-rim-${tone}`} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#FFFFFF' stopOpacity='0.95' />
            <stop offset='1' stopColor={c.rim} stopOpacity='0.45' />
          </linearGradient>
          <radialGradient id={`n3-crystal-halo-${tone}`} cx='0.5' cy='0.5' r='0.5'>
            <stop offset='0.5' stopColor={c.halo} stopOpacity='0.18' />
            <stop offset='1' stopColor={c.halo} stopOpacity='0' />
          </radialGradient>
        </g>
      )
    })}
    <radialGradient id='n3-crystal-refract' cx='0.6' cy='0.78' r='0.45'>
      <stop offset='0' stopColor='#FFFFFF' stopOpacity='0.8' />
      <stop offset='1' stopColor='#FFFFFF' stopOpacity='0' />
    </radialGradient>
    <filter id='n3-crystal-shadow' x='-80%' y='-80%' width='260%' height='260%'>
      <feDropShadow dx='0' dy='2.5' stdDeviation='2.5' floodColor='#0A1633' floodOpacity='0.22' />
    </filter>
  </>
)

const Crystal = ({ size, tone }: { size: number; tone: CrystalTone }) => (
  <g filter='url(#n3-crystal-shadow)'>
    <circle r={size * 1.55} fill={`url(#n3-crystal-halo-${tone})`} />
    <circle r={size} fill={`url(#n3-crystal-body-${tone})`} />
    <circle r={size} fill='url(#n3-crystal-refract)' />
    <circle r={size - 0.5} fill='none' stroke={`url(#n3-crystal-rim-${tone})`} strokeWidth='1' />
    <ellipse
      cx={-size * 0.32}
      cy={-size * 0.4}
      rx={size * 0.36}
      ry={size * 0.2}
      transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
      fill='#FFFFFF'
      opacity='0.95'
    />
  </g>
)

type ParticlesProps = SVGProps<SVGSVGElement> & { half: 'back' | 'front'; animate: boolean; paused?: boolean }

const Particles = ({ half, animate: moving, paused = false, ...props }: ParticlesProps) => {
  const ref = useRef<SVGSVGElement>(null)
  const clipId = `n3-clip-${half}`

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    if (paused) svg.pauseAnimations()
    else svg.unpauseAnimations()
  }, [paused])

  return (
    <svg ref={ref} viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? <rect x='-200' y='-200' width='1400' height={CY + 200} /> : <rect x='-200' y={CY} width='1400' height='700' />}
        </clipPath>
        <CrystalDefs />
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {BEADS.map((node, i) => {
          const rx = RING_RX[node.ring]
          const [x, y] = ringPoint(rx, node.angle)
          const dur = MOTION.orbitSeconds[node.ring]
          const reverse = node.ring === 1
          const start = node.angle / 360
          const begin = -dur * (reverse ? 1 - start : start)

          return (
            <g key={i} transform={moving ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <Crystal size={node.size} tone={node.ring === 0 ? 'blue' : 'yellow'} />
              {moving && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount='indefinite'
                  path={ringPath(rx)}
                  {...(reverse && { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' })}
                />
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

// ───── app chips riding the inner orbit ─────
type OrbitChipProps = {
  chip: (typeof CHIPS)[number]
  clock: MotionValue<number>
  px: MotionValue<number>
  py: MotionValue<number>
}

const OrbitChip = ({ chip, clock, px, py }: OrbitChipProps) => {
  const angle = useTransform(clock, t => chip.start + (t / MOTION.orbitSeconds[0]) * 360)
  const depth = useTransform(angle, a => Math.sin((a * Math.PI) / 180)) // -1 back … 1 front
  const left = useTransform(angle, a => `${(CX + RING_RX[0] * Math.cos((a * Math.PI) / 180)) / (ARTBOARD / 100)}%`)
  const top = useTransform(angle, a => `${(CY + RING_RX[0] * RING_FLATTEN * Math.sin((a * Math.PI) / 180)) / (ARTBOARD / 100)}%`)
  const scale = useTransform(depth, d => 0.84 + 0.16 * ((d + 1) / 2))
  const opacity = useTransform(depth, d => 0.72 + 0.28 * ((d + 1) / 2))
  const zIndex = useTransform(depth, d => (d > 0 ? 30 : 5))
  const x = useTransform(px, v => v * MOTION.ringParallax)
  const y = useTransform(py, v => v * MOTION.ringParallax)
  const Icon = chip.icon

  return (
    <m.li style={{ left, top, scale, opacity, zIndex, x, y }} className='absolute -translate-x-1/2 -translate-y-1/2'>
      <span className='n3-chip flex items-center gap-[0.55em] rounded-full py-[0.4em] pr-[0.95em] pl-[0.4em] whitespace-nowrap'>
        <span
          className={cn(
            'grid size-[1.9em] place-items-center rounded-full',
            chip.tone === 'yellow' ? 'bg-brand-yellow text-brand-navy' : 'bg-brand-blue text-white'
          )}
        >
          <Icon className='size-[1.05em]' strokeWidth={1.9} />
        </span>
        <span className='text-(color:--color-n3-ink) text-[1em] leading-none font-semibold tracking-[-0.01em]'>{chip.name}</span>
      </span>
    </m.li>
  )
}

const OrbitChips = ({ running, px, py }: { running: boolean; px: MotionValue<number>; py: MotionValue<number> }) => {
  const clock = useMotionValue(0)
  useAnimationFrame((_, delta) => {
    if (running) clock.set(clock.get() + Math.min(delta, 64) / 1000)
  })

  return (
    <ul aria-label='Apps you can run' className='pointer-events-none absolute inset-0 m-0 list-none p-0 text-[clamp(10px,1.75cqw,15px)]'>
      {CHIPS.map(chip => (
        <OrbitChip key={chip.name} chip={chip} clock={clock} px={px} py={py} />
      ))}
    </ul>
  )
}

// ───── the Key on its pad ─────
const KeyPad = (props: SVGProps<SVGSVGElement>) => {
  const padY = 650
  return (
    <svg viewBox='0 0 1000 1000' aria-hidden {...props}>
      <defs>
        <radialGradient id='n3-pad-glow' cx='0.5' cy='0.5' r='0.5'>
          <stop offset='0' stopColor='#FFD43B' stopOpacity='0.55' />
          <stop offset='0.55' stopColor='#6C95FF' stopOpacity='0.18' />
          <stop offset='1' stopColor='#6C95FF' stopOpacity='0' />
        </radialGradient>
      </defs>
      <ellipse cx={CX} cy={padY} rx='250' ry={250 * RING_FLATTEN} fill='url(#n3-pad-glow)' className='n3-pad-pulse' />
      <g fill='none' strokeWidth='1.2'>
        <ellipse cx={CX} cy={padY} rx='210' ry={210 * RING_FLATTEN} style={{ stroke: 'var(--color-n3-accent)' }} opacity='0.45' />
        <ellipse cx={CX} cy={padY} rx='150' ry={150 * RING_FLATTEN} stroke='#FFD43B' opacity='0.9' strokeDasharray='3 7' />
        <ellipse cx={CX} cy={padY} rx='92' ry={92 * RING_FLATTEN} style={{ stroke: 'var(--color-n3-accent)' }} opacity='0.3' />
      </g>
    </svg>
  )
}

// ───── core visual ─────
const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}
const isPageVisible = () => !document.hidden
const isPageVisibleOnServer = () => true

type ParallaxLayerProps = { x: MotionValue<number>; y: MotionValue<number>; reach: number; className?: string; children: ReactNode }

const ParallaxLayer = ({ x, y, reach, className, children }: ParallaxLayerProps) => {
  const tx = useTransform(x, v => v * reach)
  const ty = useTransform(y, v => v * reach)
  return (
    <m.div style={{ x: tx, y: ty }} className={cn('pointer-events-none absolute inset-0', className)}>
      {children}
    </m.div>
  )
}

const CoreVisual = () => {
  const visualRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false

  const onScreen = useInView(visualRef, { initial: true, margin: '40px' })
  const pageVisible = useSyncExternalStore(subscribeToVisibility, isPageVisible, isPageVisibleOnServer)
  const running = !reduce && onScreen && pageVisible

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 })
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 })
  const rotateY = useTransform(x, v => v * MOTION.tiltDegrees)
  const rotateX = useTransform(y, v => v * -MOTION.tiltDegrees)

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    px.set(((e.clientX - box.left) / box.width - 0.5) * 2)
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2)
  }

  const handlePointerLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <LazyMotion features={domAnimation}>
      <div
        ref={visualRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className='n3-enter @container relative -my-[4%] -ml-[12.5%] aspect-square w-[125%] max-w-none md:mx-auto md:my-0 md:w-full md:max-w-[780px] lg:mx-0 lg:w-[104%] lg:max-w-none'
      >
        <div aria-hidden className='n3-halo pointer-events-none absolute inset-[6%]' />

        <div aria-hidden className='n3-fade-edge absolute inset-0'>
          <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
            <DepthBackdrop className='absolute inset-0 size-full overflow-visible' />
            <TechnicalBackdrop className='absolute inset-0 size-full overflow-visible' />
          </ParallaxLayer>
        </div>

        <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
          <OrbitalSystem className='absolute inset-0 size-full overflow-visible' />
          <Particles half='back' animate={!reduce} paused={!running} className='absolute inset-0 size-full overflow-visible' />
        </ParallaxLayer>

        <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax * 0.5}>
          <KeyPad className='absolute inset-0 size-full overflow-visible' />
        </ParallaxLayer>

        {/* The SuperVM Key: the hero object. */}
        <div className='pointer-events-none absolute inset-0 z-10 [perspective:1400px]'>
          <m.div style={{ rotateX, rotateY }} className='absolute inset-0'>
            <div aria-hidden className='n3-key-glow absolute top-[30%] left-[22%] h-[38%] w-[56%]' />
            <div className='absolute top-[33%] left-[19%] w-[62%]'>
              <SuperKey float live keyId='SVM-4F2A-91C7' title='The SuperVM Key, included free with membership' />
            </div>
          </m.div>
        </div>

        <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax} className='z-20'>
          <Particles half='front' animate={!reduce} paused={!running} className='absolute inset-0 size-full overflow-visible' />
        </ParallaxLayer>

        <OrbitChips running={running} px={x} py={y} />

        <p className='text-(color:--color-n3-grey) pointer-events-none absolute top-[86%] left-1/2 z-30 m-0 flex -translate-x-1/2 items-center gap-1.5 text-[clamp(11px,1.5cqw,13px)] whitespace-nowrap'>
          <Sparkles className='text-brand-amber size-3.5' strokeWidth={1.8} aria-hidden />
          The SuperVM Key · free with every membership
        </p>
      </div>
    </LazyMotion>
  )
}

// ───── flip label ─────
export const FlipLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className='n3-flip-box'>
    <span className={cn('n3-flip-face', className)}>{children}</span>
    <span aria-hidden className={cn('n3-flip-face n3-flip-back', className)}>
      {children}
    </span>
  </span>
)

// ───── hero copy ─────
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } })

const HeroCopy = () => (
  <div className='relative z-10 flex flex-col justify-center'>
    <p
      {...rise(0.1)}
      className='n3-rise inline-flex w-fit items-center gap-2.5 rounded-full bg-brand-ice px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.18em] text-brand-blue uppercase'
    >
      <span aria-hidden className='n3-dot size-1.5 rounded-full bg-brand-yellow' />
      {COPY.eyebrow}
    </p>

    <h1 id='n3-title' {...rise(0.18)} className='n3-rise n3-h1 text-(color:--color-n3-ink) mt-7 font-semibold text-balance'>
      <span className='block'>{COPY.headlineLead}</span>
      <span className='block'>
        <mark className='marker'>{COPY.accentWord}</mark>.
      </span>
    </h1>

    <p {...rise(0.3)} className='n3-rise text-(color:--color-n3-grey) mt-7 max-w-[31rem] text-[17px] leading-[1.6] text-pretty lg:text-[19px]'>
      {COPY.body}
    </p>

    <div {...rise(0.4)} className='n3-rise mt-9 flex flex-wrap items-center gap-3'>
      <Link
        href={COPY.primaryCta.href}
        className='n3-flip inline-flex h-13 items-center rounded-full bg-brand-yellow px-7 text-[16px] font-semibold text-brand-navy shadow-[0_10px_30px_-12px_rgb(242_183_5/0.7)] transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:h-14'
      >
        <FlipLabel className='gap-2.5'>
          {COPY.primaryCta.label}
          <ArrowRight className='size-4' strokeWidth={2} aria-hidden />
        </FlipLabel>
      </Link>
      <Link
        href={COPY.secondaryCta.href}
        className='n3-flip border-(color:--color-n3-line) text-(color:--color-n3-ink) inline-flex h-13 items-center rounded-full border bg-(--color-n3-card) px-6 text-[16px] font-medium transition-colors hover:border-brand-blue/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:h-14'
      >
        <FlipLabel className='gap-3'>
          {COPY.secondaryCta.label}
        </FlipLabel>
      </Link>
    </div>

    <dl {...rise(0.58)} className='n3-rise mt-12 grid grid-cols-3 gap-x-4 sm:flex sm:items-stretch sm:gap-0 lg:mt-16'>
      {METRICS.map(({ value, label, icon: Icon }, i) => (
        <div
          key={label}
          className={cn('flex flex-col items-start gap-2.5 sm:pr-7', i > 0 && 'border-(color:--color-n3-line) border-l pl-4 sm:pl-7')}
        >
          <span className='grid size-9 shrink-0 place-items-center rounded-xl bg-brand-ice text-brand-blue'>
            <Icon className='size-[18px]' strokeWidth={1.7} aria-hidden />
          </span>
          <div className='flex flex-col'>
            <dt className='text-(color:--color-n3-grey) order-2 text-[13px] leading-5'>{label}</dt>
            <dd className='text-(color:--color-n3-ink) order-1 m-0 text-[14px] leading-5 font-semibold sm:whitespace-nowrap'>{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  </div>
)

// ───── floor grid ─────
const CELL = { w: 84, h: 48 }

type FloorGridProps = SVGProps<SVGSVGElement> & { id: string; color?: string; strokeWidth?: number }

const FloorGrid = ({ id, color = 'var(--color-n3-grid)', strokeWidth = 0.8, ...props }: FloorGridProps) => (
  <svg aria-hidden width='100%' height='100%' {...props}>
    <defs>
      <pattern id={id} width={CELL.w} height={CELL.h} patternUnits='userSpaceOnUse'>
        <path
          d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
          fill='none'
          style={{ stroke: color }}
          strokeWidth={strokeWidth}
        />
      </pattern>
    </defs>
    <rect width='100%' height='100%' fill={`url(#${id})`} />
  </svg>
)

const SPOT = 340

const HeroFloor = () => {
  const ref = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const litRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const spot = spotRef.current
    const lit = litRef.current
    const section = el?.parentElement
    if (!el || !spot || !lit || !section) return

    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`
      lit.style.height = `${entry.contentRect.height}px`
    })
    resize.observe(section)

    let frame = 0
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect()
        const x = e.clientX - box.left - SPOT / 2
        const y = e.clientY - box.top - SPOT / 2
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`
        el.dataset.spot = 'on'
      })
    }
    const handlePointerLeave = () => {
      cancelAnimationFrame(frame)
      el.dataset.spot = 'off'
    }

    section.addEventListener('pointermove', handlePointerMove)
    section.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden data-spot='off' className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
      <FloorGrid id='n3-floor-cell' className='n3-floor absolute inset-0' />
      <div ref={spotRef} style={{ width: SPOT, height: SPOT }} className='n3-floor-spot'>
        <div ref={litRef} className='n3-floor-lit'>
          <FloorGrid id='n3-floor-cell-lit' color='var(--color-n3-accent)' strokeWidth={1} className='block size-full' />
        </div>
      </div>
    </div>
  )
}

// ───── hero ─────
const HeroBody = () => (
  <section id='top' aria-labelledby='n3-title' className='n3-hero relative isolate overflow-x-clip'>
    <HeroFloor />
    <div className='n3-frame mx-auto grid max-w-360 items-center gap-6 pt-8 pb-12 lg:min-h-[inherit] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-10 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-16'>
      <HeroCopy />
      <CoreVisual />
    </div>
  </section>
)

export const SyntraStyles = () => <style>{BLOCK_CSS}</style>

/** The hero on its own (the header lives in components/site/site-header.tsx). */
export const Hero = () => (
  <>
    <SyntraStyles />
    <div className='n3-root n3-bg text-(color:--color-n3-ink) w-full font-sans antialiased'>
      <HeroBody />
    </div>
  </>
)

export default Hero
