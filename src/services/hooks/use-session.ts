import { useQuery } from '@tanstack/react-query'

import { meQueryOptions } from '@/services/hooks/use-me'
import type { Profile } from '@/types/auth'

export type Session =
  | { status: 'loading' }
  | { status: 'authenticated'; user: Profile }
  | { status: 'unauthenticated' }
  | { status: 'error'; retry: () => void }

/** Who is signed in, read in the browser: the session cookie never reaches the server. */
export function useSession(): Session {
  const { data, isError, isPending, refetch } = useQuery(meQueryOptions)

  if (data) return { status: 'authenticated', user: data }
  if (isError) return { status: 'error', retry: () => void refetch() }
  if (isPending) return { status: 'loading' }
  return { status: 'unauthenticated' }
}
