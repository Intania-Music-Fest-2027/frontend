import type { Metadata } from 'next'

import { SessionGroupRankView } from '@/features/rank/components/session-group-rank-view'

export const metadata: Metadata = {
  title: 'อันดับกลุ่ม | Intania Music Fest 2027',
}

export default function RankPage() {
  return (
    <main className="flex flex-1 justify-center bg-primary">
      <div className="w-full max-w-[430px] pb-28">
        <SessionGroupRankView />
      </div>
    </main>
  )
}
