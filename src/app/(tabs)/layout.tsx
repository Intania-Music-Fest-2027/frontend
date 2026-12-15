import { Suspense } from 'react'

import { TabBar, TabBarView } from '@/components/tab-bar'
import { getSignedInUser } from '@/lib/signed-in-user'

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Suspense fallback={<TabBarView signedIn={false} />}>
        <SignedInTabBar />
      </Suspense>
    </>
  )
}

async function SignedInTabBar() {
  const user = await getSignedInUser()
  return <TabBar signedIn={user !== null} />
}
