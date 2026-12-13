import { useId } from 'react'

import { cn } from '@/utils/cn'

type Props = {
  className?: string
}

// Geometry in a 200×200 viewBox: the record has radius 100 around (100, 100).
const C = 100
const LABEL_R = 38
const GROOVES_FROM = 41 // lead-out area between the label and the grooves
const GROOVES_TO = 97 // lead-in edge
const TRACK_GAPS = [52, 63, 74, 86] // smooth bands between songs

/** Pie slice from the center, angles in degrees clockwise from 12 o'clock. */
function wedge(fromDeg: number, toDeg: number, r = 110): string {
  const point = (deg: number) => {
    const rad = (deg * Math.PI) / 180
    return `${C + r * Math.sin(rad)} ${C - r * Math.cos(rad)}`
  }
  return `M${C} ${C} L${point(fromDeg)} A${r} ${r} 0 0 1 ${point(toDeg)} Z`
}

/**
 * Spinning vinyl record (decorative), drawn as SVG to match the Figma artwork.
 *
 * Two layers: the record itself turns, while the light (sheen, streak, rim) stays still, the way a
 * real record looks under a lamp. The label print and its uneven ink are what show the turning.
 * Size it with className; it keeps a square shape. It does not turn when reduced motion is on.
 */
export function VinylRecord({ className }: Props) {
  // Unique SVG ids so two records on one page don't share gradients.
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const ref = (name: string) => `url(#${id}-${name})`

  return (
    <div aria-hidden className={cn('relative aspect-square', className)}>
      {/* The record: turns. */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full rounded-full shadow-[0_24px_60px_rgb(0_0_0/0.6)] motion-safe:animate-[spin_4s_linear_infinite]"
      >
        <defs>
          <radialGradient id={`${id}-disc`}>
            <stop offset="0" stopColor="#141414" />
            <stop offset="0.45" stopColor="#0a0a0a" />
            <stop offset="1" stopColor="#050505" />
          </radialGradient>
          {/* spreadMethod="repeat" turns one tiny gradient into hundreds of grooves. */}
          <radialGradient
            id={`${id}-grooves`}
            gradientUnits="userSpaceOnUse"
            cx={C}
            cy={C}
            r="1.1"
            spreadMethod="repeat"
          >
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.022" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-label`} cx="0.42" cy="0.38" r="0.7">
            <stop offset="0" stopColor="#a3161e" />
            <stop offset="0.6" stopColor="#8c1118" />
            <stop offset="1" stopColor="#700b12" />
          </radialGradient>
          <radialGradient
            id={`${id}-label-rings`}
            gradientUnits="userSpaceOnUse"
            cx={C}
            cy={C}
            r="4"
            spreadMethod="repeat"
          >
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="0.5" stopColor="#000" stopOpacity="0.05" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-ink`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-hole`} cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fafafa" />
            <stop offset="0.5" stopColor="#a1a1aa" />
            <stop offset="1" stopColor="#27272a" />
          </radialGradient>
          <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" />
          </filter>
          <filter id={`${id}-soft`}>
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <mask id={`${id}-groove-area`}>
            <circle cx={C} cy={C} r={GROOVES_TO} fill="#fff" />
            <circle cx={C} cy={C} r={GROOVES_FROM} fill="#000" />
          </mask>
          {/* Circle path for the label text, starting at 9 o'clock and running clockwise. */}
          <path id={`${id}-text-arc`} d={`M${C - 29} ${C} a29 29 0 1 1 58 0 a29 29 0 1 1 -58 0`} />
          <clipPath id={`${id}-disc-clip`}>
            <circle cx={C} cy={C} r="100" />
          </clipPath>
        </defs>

        <circle cx={C} cy={C} r="100" fill={ref('disc')} />
        <g mask={ref('groove-area')}>
          <circle cx={C} cy={C} r={GROOVES_TO} fill={ref('grooves')} />
          {TRACK_GAPS.map((r) => (
            <circle
              key={r}
              cx={C}
              cy={C}
              r={r}
              fill="none"
              stroke="#000"
              strokeOpacity="0.5"
              strokeWidth="0.5"
            />
          ))}
        </g>
        <rect width="200" height="200" filter={ref('grain')} clipPath={ref('disc-clip')} />

        <circle cx={C} cy={C} r={LABEL_R} fill={ref('label')} />
        <circle cx={C} cy={C} r={LABEL_R} fill={ref('label-rings')} />
        {/* Uneven ink: a lighter patch off to one side, so the turning label is visible. */}
        <ellipse
          cx="88"
          cy="84"
          rx="17"
          ry="11"
          fill={ref('ink')}
          filter={ref('soft')}
          transform="rotate(-30 88 84)"
        />
        {/* Label print in a darker red: low contrast like the Figma label, but it shows the turn. */}
        <text fill="#5c070d" fontSize="5.2" fontWeight="700" letterSpacing="1.6">
          <textPath href={`#${id}-text-arc`}>INTANIA MUSIC FEST 2027</textPath>
        </text>
        <circle cx={C} cy={C} r={LABEL_R} fill="none" stroke="#3d0609" strokeWidth="0.8" />
        <circle cx={C} cy={C} r="1.9" fill={ref('hole')} />
        <circle cx={C} cy={C} r="0.7" fill="#0a0a0a" />
      </svg>

      {/* The light: stays still while the record turns. */}
      <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 size-full">
        <defs>
          <radialGradient
            id={`${id}-shine-rings`}
            gradientUnits="userSpaceOnUse"
            cx={C}
            cy={C}
            r="1.1"
            spreadMethod="repeat"
          >
            <stop offset="0" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
          </radialGradient>
          <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter id={`${id}-blur-wide`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <mask id={`${id}-streak`}>
            <g mask={`url(#${id}-light-area)`}>
              <path d={wedge(114, 124)} fill="#fff" opacity="0.85" filter={ref('blur')} />
              <path d={wedge(296, 302)} fill="#fff" opacity="0.18" filter={ref('blur')} />
            </g>
          </mask>
          <mask id={`${id}-sheen`}>
            <g mask={`url(#${id}-light-area)`}>
              <path d={wedge(15, 85)} fill="#fff" opacity="0.22" filter={ref('blur-wide')} />
            </g>
          </mask>
          <mask id={`${id}-light-area`}>
            <circle cx={C} cy={C} r={GROOVES_TO + 1} fill="#fff" />
            <circle cx={C} cy={C} r={GROOVES_FROM - 1} fill="#000" />
          </mask>
        </defs>

        {/* Broad sheen on the upper right: the grooves catch the room light. */}
        <circle cx={C} cy={C} r="100" fill={ref('shine-rings')} mask={ref('sheen')} />
        {/* The bright streak at four o'clock, striped by the grooves. */}
        <circle cx={C} cy={C} r="100" fill={ref('shine-rings')} mask={ref('streak')} />
        {/* Rim catching the light. */}
        <circle
          cx={C}
          cy={C}
          r="99.6"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.14"
          strokeWidth="0.6"
        />
      </svg>
    </div>
  )
}
