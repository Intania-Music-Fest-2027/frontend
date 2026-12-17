'use client'

import { FoldedCard } from '@/components/folded-card'
import { useMyPoints } from '@/services/hooks/use-points'

/** Compact TOTAL POINT summary card on the point history page. */
export function PointsSummaryCard({ engGroup }: { engGroup: string | null }) {
  const { data: points } = useMyPoints()

  return (
    <FoldedCard
      className="drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]"
      bodyClassName="gap-4 p-0"
    >
      <div className="flex items-center justify-between px-4 font-display text-sm leading-[1.2]">
        <h2 className="font-medium tracking-[0.24em] text-bg-base">TOTAL POINT</h2>
        {engGroup && <p className="bg-bg-base px-2 py-1 font-bold text-white">GROUP {engGroup}</p>}
      </div>
      <div className="flex items-end justify-between px-4">
        <p className="flex items-end gap-2 font-display whitespace-nowrap">
          <span className="text-[48px] leading-[1.2] font-bold tracking-[-0.02em] text-bg-base [text-box:trim-both_cap_alphabetic]">
            {points ? points.total : <span className="text-bg-base/20">–</span>}
          </span>
          <span className="text-lg leading-normal font-medium text-brand-red-ink [text-box:trim-both_cap_alphabetic]">
            PT
          </span>
        </p>
      </div>
      <dl className="grid h-16 grid-cols-3 bg-bg-base">
        <PointBreakdown label="ชวนเพื่อน" value={points?.invite} />
        <PointBreakdown label="กิจกรรม" value={points?.activity} />
        <PointBreakdown label="โค้ดเพื่อน" value={points && points.invitee + points.redeem} />
      </dl>
    </FoldedCard>
  )
}

function PointBreakdown({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="flex flex-col-reverse items-center justify-center">
      <dt className="font-card text-xs leading-[1.6] font-medium text-text-secondary">{label}</dt>
      <dd className="font-display text-xl leading-normal font-bold text-white">
        {value === undefined ? '–' : `+${value}`}
      </dd>
    </div>
  )
}
