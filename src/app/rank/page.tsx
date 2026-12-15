import type { Metadata } from 'next'
import { Suspense } from 'react'

import { TabBar } from '@/components/tab-bar'
import { GroupRankView } from '@/features/rank/components/group-rank-view'
import { getSignedInUser } from '@/lib/signed-in-user'

export const metadata: Metadata = {
  title: 'อันดับกลุ่ม | Intania Music Fest 2027',
}

export default function RankPage() {
  return (
    <Suspense fallback={<main className="flex-1 bg-primary" />}>
      <Rank />
    </Suspense>
  )
}

// Reads the session cookie, so it renders inside <Suspense> (Cache Components).
async function Rank() {
  const user = await getSignedInUser()

  return (
    <>
      <main className="flex flex-1 justify-center bg-primary">
        <div className="w-full max-w-[430px] pb-28">
          <GroupRankView myGroup={user?.engGroup ?? null} />
        </div>
      </main>
      <TabBar active="rank" signedIn={user !== null} />
    </>
  )
}
