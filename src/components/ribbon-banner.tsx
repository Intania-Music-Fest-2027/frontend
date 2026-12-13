import { cn } from '@/utils/cn'

type Props = {
  children: React.ReactNode
  className?: string
}

/** Full-width red ribbon with folded ends, used for page titles on the landing and login pages. */
export function RibbonBanner({ children, className }: Props) {
  return (
    <div
      className={cn(
        'relative flex h-10 w-full items-center justify-center bg-[#a8141c] px-10 text-center font-semibold',
        className,
      )}
    >
      <span aria-hidden className="absolute inset-y-1 left-0 w-6 bg-zinc-300" />
      {children}
      <span aria-hidden className="absolute inset-y-1 right-0 w-6 bg-zinc-300" />
    </div>
  )
}
