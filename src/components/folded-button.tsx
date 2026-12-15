import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/utils/cn'

type Props = {
  href: string
  children: React.ReactNode
  className?: string
  /** Use a plain <a> for links that leave the app (e.g. the backend's Google login). */
  fullPageLoad?: boolean
}

/** White button with a folded top-right corner and a hard shadow, from the Figma redesign. */
export function FoldedButton({ href, children, className, fullPageLoad = false }: Props) {
  const classes = cn(
    'relative flex h-13 w-full items-center justify-center gap-4 px-4 font-card text-lg leading-tight font-semibold text-bg-base outline-offset-4 focus-visible:outline-2 focus-visible:outline-white',
    className,
  )
  const content = (
    <>
      {/* White shape with a folded corner and its shadow, drawn 4px past the button's edges. */}
      <Image
        src="/images/button-corner.svg"
        alt=""
        width={354}
        height={56}
        className="absolute top-0 left-0 h-[calc(100%+4px)] w-[calc(100%+4px)] max-w-none"
      />
      {children}
    </>
  )

  return fullPageLoad ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
