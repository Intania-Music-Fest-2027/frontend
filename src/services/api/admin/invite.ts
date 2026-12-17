import { api } from '@/lib/api-client'
import type { InviterRankOutputBody, InviterRankParams } from '@/types/admin/invite'

// Admin only (401 UNAUTHORIZED when signed out, 403 FORBIDDEN for non-admins).
export function getAdminInviterRank(params?: InviterRankParams): Promise<InviterRankOutputBody> {
  return api.get<InviterRankOutputBody>('/v1/admin/invite/rank', {
    params: params ? { limit: params.limit, offset: params.offset } : undefined,
  })
}
