import { cn } from '@/utils/cn'

type Props = {
  title: string
  /** light: white label (the main channel). dark: dark label. */
  tone: 'light' | 'dark'
  children: React.ReactNode
}

/** A labelled group of social cards ("ช่องทางหลัก", "ช่องทางอื่น ๆ"). */
export function ChannelSection({ title, tone, children }: Props) {
  return (
    <section className="flex flex-col gap-3">
      <h2
        className={cn(
          'self-start px-3 py-2 font-card leading-[1.2] font-semibold',
          tone === 'light' ? 'bg-white text-bg-base' : 'bg-bg-base text-white',
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}
