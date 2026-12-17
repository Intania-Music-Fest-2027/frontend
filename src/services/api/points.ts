import { api } from '@/lib/api-client'
import type { MyPoints, MyPointsHistory } from '@/types/points'

// Needs a signed-in user (401 UNAUTHORIZED otherwise).
export function getMyPoints(): Promise<MyPoints> {
  return api.get<MyPoints>('/v1/me/points')
}

// Needs a signed-in user (401 UNAUTHORIZED otherwise).
export function getMyPointsHistory(): Promise<MyPointsHistory> {
  return api.get<MyPointsHistory>('/v1/me/points/history')
}
