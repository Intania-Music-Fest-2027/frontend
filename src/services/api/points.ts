import { api } from '@/lib/api-client'
import type { MyPoints } from '@/types/points'

// Needs a signed-in user (401 UNAUTHORIZED otherwise).
export function getMyPoints(): Promise<MyPoints> {
  return api.get<MyPoints>('/v1/me/points')
}
