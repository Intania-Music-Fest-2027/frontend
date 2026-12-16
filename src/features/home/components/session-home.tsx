'use client'

import HomeLoading from '@/app/(tabs)/loading'
import { useSession } from '@/services/hooks/use-session'

import { GuestHome } from './guest-home'
import { MemberHome } from './member-home'

/** The guest poster or the member's points, depending on the session. */
export function SessionHome() {
  const session = useSession()

  if (session.status === 'loading') return <HomeLoading />
  return session.status === 'authenticated' ? <MemberHome user={session.user} /> : <GuestHome />
}
