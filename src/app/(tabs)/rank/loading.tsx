import { RankHeader } from '@/features/rank/components/rank-header'
import { RankSkeleton } from '@/features/rank/components/rank-skeleton'

export default function RankLoading() {
  return (
    <main className="flex flex-1 justify-center bg-page-inner">
      <div className="w-full max-w-[430px] pb-28">
        <RankHeader />
        <div className="px-5 pt-2 pb-10">
          <RankSkeleton />
        </div>
      </div>
    </main>
  )
}
