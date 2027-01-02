import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/utils/cn'

type Variant = 'white' | 'red' | 'red-on-light'

type CommonProps = {
  children: React.ReactNode
  className?: string
  /**
   * white: dark text, dark shadow (on red pages). red: white text, white shadow (on dark panels).
   * red-on-light: white text, dark shadow (on white sheets).
   */
  variant?: Variant
}

const SHAPES: Record<Variant, string> = {
  white: '/images/button-corner.svg',
  red: '/images/button-corner-red.svg',
  'red-on-light': '/images/button-corner-red-dark.svg',
}

function classes(variant: Variant, className?: string) {
  return cn(
    'relative flex h-13 w-full items-center justify-center gap-4 px-4 font-card text-lg leading-tight font-semibold outline-offset-4 focus-visible:outline-2 focus-visible:outline-white',
    variant === 'white' ? 'text-bg-base' : 'text-white',
    className,
  )
}

function Content({ variant, children }: { variant: Variant; children: React.ReactNode }) {
  return (
    <>
      {/* The shape with a folded corner and its shadow, drawn 4px past the button's edges. */}
      <Image
        src={SHAPES[variant]}
        alt=""
        width={354}
        height={56}
        className="absolute top-0 left-0 h-[calc(100%+4px)] w-[calc(100%+4px)] max-w-none"
      />
      {children}
    </>
  )
}

type LinkProps = CommonProps & {
  href: string
  /** Use a plain <a> for links that leave the app (e.g. the backend's Google login). */
  fullPageLoad?: boolean
}

/** Link styled as a button with a folded top-right corner and a hard shadow, from the Figma redesign. */
export function FoldedButton({
  href,
  children,
  className,
  variant = 'white',
  fullPageLoad = false,
}: LinkProps) {
  const content = <Content variant={variant}>{children}</Content>
  return fullPageLoad ? (
    <a href={href} className={classes(variant, className)}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes(variant, className)}>
      {content}
    </Link>
  )
}

type SubmitProps = CommonProps & {
  disabled?: boolean
}

/** Form submit button with the same folded corner. */
export function FoldedSubmitButton({
  children,
  className,
  variant = 'white',
  disabled,
}: SubmitProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={classes(variant, cn('disabled:opacity-70', className))}
    >
      <Content variant={variant}>{children}</Content>
    </button>
  )
}
