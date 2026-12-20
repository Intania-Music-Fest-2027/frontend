'use client'

import { FoldedCard } from '@/components/folded-card'
import { useMyPoints } from '@/services/hooks/use-points'

/**
 * The MY POINT card. Its numbers show "–" while the points load or when they cannot be loaded.
 * It shares one request with InvitedCount through React Query.
 */
export function PointsCard({ engGroup }: { engGroup: string | null }) {
  const { data: points } = useMyPoints()

  return (
    <FoldedCard
      className="drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]"
      bodyClassName="gap-6 p-0"
    >
      <div className="flex items-center justify-between px-4 font-display text-sm leading-[1.2]">
        <h2 className="font-medium tracking-[0.24em] text-bg-base">MY POINT</h2>
        {engGroup && <p className="bg-bg-base px-2 py-1 font-bold text-white">GROUP {engGroup}</p>}
      </div>
      {/* Figma trims these numbers to their cap height (0.7em in Space Grotesk). */}
      <p className="flex items-end justify-center gap-2 font-display">
        <span className="text-[70px] sm:text-[104px] leading-[0.7] font-bold tracking-[-0.02em] text-bg-base">
          {points ? points.total : <span className="text-bg-base/20">–</span>}
        </span>
        <span className="text-2xl leading-[0.7] font-medium text-brand-red-ink">PT</span>
      </p>
      <dl className="grid h-16 grid-cols-3 bg-bg-base">
        <PointSource label="ชวนเพื่อน" value={points?.invite} />
        <PointSource label="กิจกรรม" value={points?.activity} />
        {/* Friend's code at sign-up plus redeem codes, as in the demo (backend PR #17). */}
        <PointSource label="โค้ดเพื่อน" value={points && points.invitee + points.redeem} />
      </dl>
    </FoldedCard>
  )
}

function PointSource({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="flex flex-col-reverse items-center justify-center">
      <dt className="font-card text-xs leading-[1.6] font-medium text-text-secondary">{label}</dt>
      <dd className="font-display text-2xl leading-normal font-bold text-white">
        {value === undefined ? '–' : `+${value}`}
      </dd>
    </div>
  )
}

/** "ชวนแล้ว N คน" under the invite heading. */
export function InvitedCount() {
  const { data: points } = useMyPoints()
  return (
    <p className="text-sm leading-[1.6] font-medium">ชวนแล้ว {points?.invitedCount ?? '–'} คน</p>
  )
}
