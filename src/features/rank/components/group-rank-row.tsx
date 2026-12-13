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
  // Empty groups have no real rank: early on most groups have 0 members and would all tie.
  const hasMembers = item.members > 0
  const medal = hasMembers ? MEDAL_CLASSES[item.rank] : undefined

  return (
    <li
      aria-current={isMine ? 'true' : undefined}
      className={cn(
        'flex min-h-12 items-center gap-3 rounded-xl border bg-card px-3 py-2',
        isMine && 'border-primary bg-primary/15',
      )}
    >
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold',
          medal ?? 'text-muted-foreground',
        )}
      >
        {hasMembers ? item.rank : '–'}
      </span>

      {/* The badge goes under the name, not on the bar, so it never hides part of a bar. */}
      <div className="flex w-24 shrink-0 flex-col items-start gap-1">
        <span className="max-w-full truncate font-semibold">Group {item.group}</span>
        {isMine && (
          <span className="rounded-full bg-white px-2 text-[11px] leading-4 font-semibold text-primary">
            กลุ่มของคุณ
          </span>
        )}
      </div>

      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn('h-full rounded-full', isMine ? 'bg-[#ff6b70]' : 'bg-primary/80')}
          style={{ width: `${fill * 100}%` }}
        />
      </div>

      <span className="w-10 shrink-0 text-right font-semibold tabular-nums">{item.members}</span>
    </li>
  )
}
