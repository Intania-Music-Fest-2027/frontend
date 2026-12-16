import 'server-only'

import { cookies } from 'next/headers'

import { api } from '@/lib/api-client'
import { isApiFailure } from '@/types/api-response'
import type { Profile } from '@/types/auth'

const SESSION_COOKIE_NAME = 'imf_session'

export async function getUserFromCookie(): Promise<Profile | null> {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE_NAME)

  if (!session?.value) {
    return null
  }

  try {
    return await api.get<Profile>('/v1/me', {
      cookie: `${SESSION_COOKIE_NAME}=${session.value}`,
      cache: 'no-store',
    })
  } catch (error) {
    if (isApiFailure(error) && (error.status === 401 || error.code === 'UNAUTHORIZED')) {
      return null
    }
    throw error
  }
}
