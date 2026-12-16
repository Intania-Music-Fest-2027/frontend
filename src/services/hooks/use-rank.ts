import { useQuery } from '@tanstack/react-query'

import { getGroupRanks } from '@/services/api/rank'

export function useGroupRanks() {
  return useQuery({
    queryKey: ['rank', 'groups'],
    queryFn: getGroupRanks,
    retry: false,
  })
}
