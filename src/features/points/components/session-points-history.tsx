'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { SessionError } from '@/components/session-error'
import { useSession } from '@/services/hooks/use-session'

import { PointsHistorySkeleton } from './points-history-skeleton'
import { PointsHistoryView } from './points-history-view'

/** The signed-in user's point history; guests go to /login. */
export function SessionPointsHistory() {
  const router = useRouter()
  const session = useSession()
  const wasAuthenticated = useRef(false)

  useEffect(() => {
    if (session.status === 'authenticated') wasAuthenticated.current = true
    // After logout, go where the logout sheet goes so the two redirects cannot race.
    if (session.status === 'unauthenticated')
      router.replace(wasAuthenticated.current ? '/' : '/login')
  }, [session.status, router])

  if (session.status === 'loading') return <PointsHistorySkeleton />
  if (session.status === 'authenticated') return <PointsHistoryView user={session.user} />
  if (session.status === 'error') {
    return (
      <div className="px-5 pt-6">
        <SessionError onRetry={session.retry} />
      </div>
    )
  }
  return null
}
