import type { GroupRank } from '@/types/rank'

import { formatRank } from '../format'
import { Fold, TRIM } from './rank-header'

/** The first three groups: a big white card for the leader, two dark cards under it. */
export function TopGroups({ groups }: { groups: GroupRank[] }) {
  const [first, ...others] = groups
  if (!first) return null

  return (
    <ol className="grid grid-cols-2 gap-4">
      <li className="col-span-2 flex drop-shadow-[4px_4px_0_var(--color-bg-deep)]">
        <div className="flex min-w-0 flex-1 items-center gap-4 bg-white">
          <p className="flex size-22 shrink-0 items-center justify-center bg-status-gold px-2 py-4 font-display text-[56px] leading-[1.2] font-bold tracking-[-0.02em] text-white">
            <span className={TRIM}>{formatRank(first)}</span>
          </p>
          <div className="flex min-w-0 flex-col gap-2 pb-2">
            <p className="truncate font-display text-2xl leading-[1.2] font-medium text-bg-base">
              Group {first.group}
            </p>
            <Members
              count={first.members}
              className="text-[40px] tracking-[-0.01em] text-bg-base"
              unitClassName="text-base text-brand-red-ink"
            />
          </div>
        </div>
        <Fold className="bg-white" />
      </li>

      {others.map((item) => (
        <li key={item.group} className="flex min-w-0 flex-col gap-2 bg-bg-base">
          <span aria-hidden className="h-1 bg-white" />
          <div className="flex flex-col gap-2 px-4 py-2 text-white">
            <p className="font-display text-[40px] leading-[1.2] font-bold tracking-[-0.02em] [text-box:trim-both_cap_alphabetic]">
              {formatRank(item)}
            </p>
            <div className="flex h-15 flex-col justify-center gap-2 pb-2">
              <p className="truncate font-display text-xl leading-[1.2] font-medium">
                Group {item.group}
              </p>
              <Members
                count={item.members}
                className="text-[28px] tracking-[-0.01em]"
                unitClassName="text-sm text-text-secondary"
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

function Members({
  count,
  className,
  unitClassName,
}: {
  count: number
  className: string
  unitClassName: string
}) {
  return (
    <p className="flex items-end gap-1 leading-[1.2]">
      <span className={`font-display font-bold ${TRIM} ${className}`}>{count}</span>
      <span className={`font-card font-medium ${TRIM} ${unitClassName}`}>คน</span>
    </p>
  )
}
