import { api } from '@/lib/api-client'
import { isApiFailure } from '@/types/api-response'
import type { Profile, UpdateProfileBody } from '@/types/auth'

export function getMe(): Promise<Profile> {
  return api.get<Profile>('/v1/me')
}

/** The signed-in profile, or null when signed out. */
export async function getSession(): Promise<Profile | null> {
  try {
    return await getMe()
  } catch (error) {
    if (isApiFailure(error) && (error.status === 401 || error.code === 'UNAUTHORIZED')) {
      return null
    }
    throw error
  }
}

export function updateMe(body: UpdateProfileBody): Promise<Profile> {
  return api.patch<Profile>('/v1/me', body)
}
