import type { GroupRank } from '@/types/rank'
import { cn } from '@/utils/cn'

// Rank badge colors for the top 3 (gold, silver, bronze).
const MEDAL_CLASSES: Record<number, string> = {
  1: 'bg-[#f5c542] text-[#3a2600]',
  2: 'bg-[#e4e4e7] text-[#27272a]',
  3: 'bg-[#e0915f] text-[#3b1a06]',
}

type Props = {
  item: GroupRank
  /** Share of the bar to fill, from 0 to 1. */
  fill: number
  isMine: boolean
}

export function GroupRankRow({ item, fill, isMine }: Props) {
  // No medal for empty groups: early on most groups have 0 members and share one rank.
  const medal = item.members > 0 ? MEDAL_CLASSES[item.rank] : undefined

  return (
    <li
      aria-current={isMine ? 'true' : undefined}
      className={cn(
        'flex h-12 items-center gap-3 rounded-xl border bg-card px-3',
        isMine && 'border-primary bg-primary/15',
      )}
    >
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold',
          medal ?? 'text-muted-foreground',
        )}
      >
        {item.rank}
      </span>

      <span className="w-24 shrink-0 truncate font-semibold">Group {item.group}</span>

      <div className="relative flex flex-1 items-center">
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn('h-full rounded-full', isMine ? 'bg-[#ff6b70]' : 'bg-primary/80')}
            style={{ width: `${fill * 100}%` }}
          />
        </div>
        {isMine && (
          <span className="absolute right-0 rounded-full bg-white px-2 text-[11px] leading-5 font-semibold text-primary">
            กลุ่มของคุณ
          </span>
        )}
      </div>

      <span className="w-10 shrink-0 text-right font-semibold tabular-nums">{item.members}</span>
    </li>
  )
}
