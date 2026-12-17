import { PointsHeader } from '@/features/points/components/points-header'
import { PointsHistorySkeleton } from '@/features/points/components/points-history-skeleton'

export default function PointsLoading() {
  return (
    <main className="flex flex-1 justify-center bg-page-inner">
      <div className="w-full max-w-[430px] pt-14 pb-28">
        <PointsHeader />
        <PointsHistorySkeleton />
      </div>
    </main>
  )
}
