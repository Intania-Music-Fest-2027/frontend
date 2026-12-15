import Image from 'next/image'

import { cn } from '@/utils/cn'

type Props = {
  children: React.ReactNode
  /** Size and shadow color of the card. */
  className?: string
  /** Spacing inside the white body, under the folded corner. */
  bodyClassName?: string
}

/** White card with a folded top-right corner and a hard shadow, from the Figma redesign. */
export function FoldedCard({ children, className, bodyClassName }: Props) {
  return (
    <div className={cn('flex flex-col drop-shadow-[4px_4px_0_var(--color-bg-deep)]', className)}>
      <Image src="/images/card-corner.svg" alt="" width={350} height={16} className="h-4 w-full" />
      <div className={cn('flex flex-col gap-4 bg-white px-4 pt-2 pb-8', bodyClassName)}>
        {children}
      </div>
    </div>
  )
}
