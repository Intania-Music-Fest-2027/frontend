import { useId } from 'react'

import { cn } from '@/utils/cn'

type Props = {
  children: React.ReactNode
  className?: string
}

/**
 * Full-width cloth ribbon taped down at both ends, used for page titles on the landing and login
 * pages. Matches the Figma artwork: crimson cloth with soft folds and a fine grain, and grey paper
 * tape with torn top and bottom edges.
 */
export function RibbonBanner({ children, className }: Props) {
  return (
    <div
      className={cn(
        'relative flex h-10 w-full items-center justify-center px-10 text-center font-semibold',
        className,
      )}
    >
      <Cloth />
      <Tape className="left-0" />
      <span className="relative drop-shadow-[0_1px_1px_rgb(0_0_0/0.35)]">{children}</span>
      <Tape className="right-0 -scale-x-100" />
    </div>
  )
}

// The SVGs below have no viewBox, so they draw in CSS pixels and never stretch the texture.

function Cloth() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')

  return (
    <svg aria-hidden className="absolute inset-0 size-full">
      <defs>
        {/* Soft diagonal folds: the cloth is a little lighter or darker where it bends. */}
        <linearGradient id={`${id}-folds`} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#000" stopOpacity="0.12" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.3" stopColor="#000" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.72" stopColor="#000" stopOpacity="0.12" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.1" />
        </linearGradient>
        <filter id={`${id}-weave`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="#a40d26" />
      <rect width="100%" height="100%" fill={`url(#${id}-folds)`} />
      <rect width="100%" height="100%" filter={`url(#${id}-weave)`} />
      {/* Darker hem along the top and bottom edges. */}
      <rect width="100%" height="100%" fill="none" stroke="#6e0718" strokeOpacity="0.6" />
    </svg>
  )
}

/** Paper tape on the left end; mirror it with -scale-x-100 for the right end. */
function Tape({ className }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')

  return (
    <svg
      aria-hidden
      className={cn(
        'absolute top-[12%] h-[76%] w-6 overflow-visible drop-shadow-[0_1px_1px_rgb(0_0_0/0.3)]',
        className,
      )}
    >
      <defs>
        {/* Tears the top and bottom edges: strong noise along x, almost none along y. */}
        <filter id={`${id}-torn`} x="0" y="-15%" width="100%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="2" yChannelSelector="G" />
        </filter>
        <filter id={`${id}-mottle`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="2" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 -0.06" />
        </filter>
      </defs>
      <g filter={`url(#${id}-torn)`}>
        <rect width="100%" height="100%" fill="#d9d9d9" />
        <rect width="100%" height="100%" filter={`url(#${id}-mottle)`} />
      </g>
    </svg>
  )
}
