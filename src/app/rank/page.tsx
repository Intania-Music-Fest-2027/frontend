import type { Metadata } from 'next'

import { GroupRankView } from '@/features/rank/components/group-rank-view'

export const metadata: Metadata = {
  title: 'อันดับกลุ่ม | Intania Music Fest 2027',
}

export default function RankPage() {
  return (
    <main className="flex flex-1 justify-center bg-[linear-gradient(to_bottom,var(--color-header)_0%,#3a0507_18%,var(--color-background)_40%)]">
      <div className="flex w-full max-w-[430px] flex-col px-5 pt-10 pb-12">
        <h1 className="mb-6 text-2xl font-bold">อันดับกลุ่ม</h1>
        <GroupRankView />
      </div>
    </main>
  )
}
