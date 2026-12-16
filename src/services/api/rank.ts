import { api } from '@/lib/api-client'
import type { GroupRankList } from '@/types/rank'

// Needs a signed-in user. 403 RANK_CLOSED while the admin keeps the page closed.
export function getGroupRanks(): Promise<GroupRankList> {
  return api.get<GroupRankList>('/v1/rank/groups')
}
