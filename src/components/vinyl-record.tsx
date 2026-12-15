import Image from 'next/image'

import { cn } from '@/utils/cn'

type Props = {
  className?: string
}

/**
 * Spinning vinyl record (decorative), the photo from the Figma design clipped to a circle.
 * One turn every 2 seconds as in the Figma animation; it stays still when reduced motion is on.
 * Size and place it with className.
 */
export function VinylRecord({ className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden rounded-full motion-safe:animate-[spin_2s_linear_infinite]',
        className,
      )}
    >
      <Image src="/images/vinyl.png" alt="" fill sizes="390px" priority className="object-cover" />
    </div>
  )
}
