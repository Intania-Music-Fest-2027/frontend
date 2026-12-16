import { api } from '@/lib/api-client'
import type { Profile, UpdateProfileBody } from '@/types/auth'

export function getMe(): Promise<Profile> {
  return api.get<Profile>('/v1/me')
}

export function updateMe(body: UpdateProfileBody): Promise<Profile> {
  return api.patch<Profile>('/v1/me', body)
}
