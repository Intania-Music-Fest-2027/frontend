import { cn } from '@/utils/cn'

type Props = {
  className?: string
}

/**
 * Spinning vinyl record drawn with CSS (decorative). Replace with the design asset if one is exported.
 * Size it with className; it keeps a square shape. Stops spinning when the user asks for reduced motion.
 */
export function VinylRecord({ className }: Props) {
  return (
    <div aria-hidden className={cn('relative aspect-square rounded-full shadow-2xl', className)}>
      <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,#0b0b0b_0_2px,#161616_2px_3px)] motion-safe:animate-[spin_8s_linear_infinite]">
        {/* Label: the off-center highlight is what makes the spin visible. */}
        <div className="absolute inset-[31%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#b51a22,#8a0f16_70%)]" />
        <div className="absolute inset-[49%] rounded-full bg-zinc-300" />
      </div>
      {/* Light reflection on the grooves only; it stays still while the record turns. */}
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_100deg,transparent_0_8%,rgb(255_255_255/0.18)_12%,transparent_17%_100%)] [mask-image:radial-gradient(circle_closest-side,transparent_38%,black_39%)]" />
    </div>
  )
}
