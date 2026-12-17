import type { Metadata } from 'next'

import { GroupRankView } from '@/features/rank/components/group-rank-view'
import { getSignedInUser } from '@/lib/signed-in-user'

export const metadata: Metadata = {
  title: 'อันดับกลุ่ม | Intania Music Fest 2027',
}

// Wrapped in Suspense by loading.tsx (Cache Components) because it reads the session cookie.
export default async function RankPage() {
  const user = await getSignedInUser()

  return (
    <main className="flex flex-1 justify-center bg-page-inner">
      <div className="w-full max-w-[430px] pb-28">
        <GroupRankView myGroup={user?.engGroup ?? null} />
      </div>
    </main>
  )
}
