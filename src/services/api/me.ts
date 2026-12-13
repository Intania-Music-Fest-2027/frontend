import { api } from '@/lib/api-client'
import type { Profile } from '@/types/auth'

export function getMe(): Promise<Profile> {
  return api.get<Profile>('/v1/me')
}
