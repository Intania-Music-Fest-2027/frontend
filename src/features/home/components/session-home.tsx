'use client'

import HomeLoading from '@/app/(tabs)/loading'
import { SessionError } from '@/components/session-error'
import { useSession } from '@/services/hooks/use-session'

import { GuestHome } from './guest-home'
import { MemberHome } from './member-home'

/** The guest poster, the member's points, or a retry card if the session could not be read. */
export function SessionHome() {
  const session = useSession()

  if (session.status === 'loading') return <HomeLoading />
  if (session.status === 'authenticated') return <MemberHome user={session.user} />
  if (session.status === 'error') {
    return (
      <div className="px-5 pt-8">
        <SessionError onRetry={session.retry} />
      </div>
    )
  }
  return <GuestHome />
}
