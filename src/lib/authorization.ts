import 'server-only'

import { redirect } from 'next/navigation'
import { cache } from 'react'

import { getUserFromCookie } from '@/lib/auth'
import type { Profile } from '@/types/auth'

/**
 * Ensures the current request belongs to a signed-in admin, redirecting to /login otherwise.
 * Memoized per request so multiple Server Components in the same render only call /v1/me once.
 */
export const requireAdmin = cache(async function requireAdmin(): Promise<Profile> {
  const user = await getUserFromCookie()

  if (!user || user.role !== 'admin') {
    redirect('/')
  }

  return user
})
