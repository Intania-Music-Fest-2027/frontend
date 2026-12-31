'use client'

import { type SecondTab, TabBar, type TabBarSession } from '@/components/tab-bar'
import { useSettings } from '@/services/hooks/use-admin'
import { useSession } from '@/services/hooks/use-session'
import type { RegistrationPhase } from '@/types/admin/settings'

function tabBarSession(status: ReturnType<typeof useSession>['status']): TabBarSession {
  if (status === 'authenticated') return 'signed-in'
  if (status === 'unauthenticated') return 'guest'
  return 'unknown'
}

/**
 * The group rank is for the Engineering round only. From the Chula round on (including "all",
 * which also has the Chula round open) the tab goes to rewards instead, for everyone.
 */
function secondTab(phase: RegistrationPhase | undefined, failed: boolean): SecondTab {
  if (phase === 'chula' || phase === 'all') return 'rewards'
  if (phase || failed) return 'rank'
  return 'unknown'
}

/**
 * The tab bar for the current session and registration round. A tab that depends on one of them
 * stays blank until it is known, so it does not flash from one tab to another.
 */
export function SessionTabBar() {
  const session = useSession()
  const settings = useSettings()
  return (
    <TabBar
      session={tabBarSession(session.status)}
      second={secondTab(settings.data?.registrationPhase, settings.isError)}
    />
  )
}
