import type { Metadata } from 'next'

import { PointsHeader } from '@/features/points/components/points-header'
import { SessionPointsHistory } from '@/features/points/components/session-points-history'

export const metadata: Metadata = {
  title: 'ประวัติ Point',
}

/** Figma "F-01 / Home — Point History": signed-in user's point summary and transaction list. */
export default function PointsPage() {
  return (
    <main className="flex flex-1 justify-center bg-page-inner">
      <div className="w-full max-w-[430px] pt-14 pb-28">
        <PointsHeader />
        <SessionPointsHistory />
      </div>
    </main>
  )
}
