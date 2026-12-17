'use client'

import { TabBar, type TabBarSession } from '@/components/tab-bar'
import { useSession } from '@/services/hooks/use-session'

function tabBarSession(status: ReturnType<typeof useSession>['status']): TabBarSession {
  if (status === 'authenticated') return 'signed-in'
  if (status === 'unauthenticated') return 'guest'
  return 'unknown'
}

/** The tab bar for the current session; the last tab stays blank while the session is unknown. */
export function SessionTabBar() {
  const session = useSession()
  return <TabBar session={tabBarSession(session.status)} />
}
