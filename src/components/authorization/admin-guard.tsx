'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { SessionError } from '@/components/session-error'
import { AdminPortalSkeleton } from '@/features/admin/components/admin-portal-skeleton'
import { useSession } from '@/services/hooks/use-session'

/** Redirects non-admins to /login. UI only: the backend enforces 401 and 403 on /v1/admin. */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const session = useSession()
  const isAdmin = session.status === 'authenticated' && session.user.role === 'admin'
  const isDenied =
    session.status === 'unauthenticated' ||
    (session.status === 'authenticated' && session.user.role !== 'admin')

  useEffect(() => {
    if (isDenied) router.replace('/login')
  }, [isDenied, router])

  if (isAdmin) return <>{children}</>
  if (session.status === 'error') return <SessionError onRetry={session.retry} />
  return <AdminPortalSkeleton />
}
