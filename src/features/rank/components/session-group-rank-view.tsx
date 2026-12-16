'use client'

import { useSession } from '@/services/hooks/use-session'

import { GroupRankView } from './group-rank-view'

/** The group ranking, highlighting the signed-in user's group once the session is known. */
export function SessionGroupRankView() {
  const session = useSession()
  const myGroup = session.status === 'authenticated' ? session.user.engGroup : null

  return <GroupRankView myGroup={myGroup} />
}
