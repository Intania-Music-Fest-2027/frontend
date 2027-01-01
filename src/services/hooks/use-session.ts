import { useQuery } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'

import { meQueryOptions } from '@/services/hooks/use-me'
import type { Profile } from '@/types/auth'

export type Session =
  | { status: 'loading' }
  | { status: 'authenticated'; user: Profile }
  | { status: 'unauthenticated' }
  | { status: 'error'; retry: () => void }

const noop = () => () => {}

/**
 * False on the server and while hydrating, true afterwards. The server always renders the
 * loading state, so the first client render must too, even if the `me` query already settled
 * (another component such as the tab bar can start it before a Suspense boundary hydrates).
 */
function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}

/** Who is signed in, read in the browser: the session cookie never reaches the server. */
export function useSession(): Session {
  const hydrated = useHydrated()
  const { data, isError, isPending, refetch } = useQuery(meQueryOptions)

  if (!hydrated) return { status: 'loading' }
  if (data) return { status: 'authenticated', user: data }
  if (isError) return { status: 'error', retry: () => void refetch() }
  if (isPending) return { status: 'loading' }
  return { status: 'unauthenticated' }
}
