'use client'

import { TabBar } from '@/components/tab-bar'
import { useSession } from '@/services/hooks/use-session'

/** The tab bar for the current session; it shows the guest tabs while the session loads. */
export function SessionTabBar() {
  const session = useSession()
  return <TabBar signedIn={session.status === 'authenticated'} />
}
