import { useQuery } from '@tanstack/react-query'

import { getMyPoints } from '@/services/api/points'

export function useMyPoints() {
  return useQuery({
    queryKey: ['me', 'points'],
    queryFn: getMyPoints,
    retry: false,
    // Points change when staff scan the user at the event, so refetch whenever the page is shown
    // again instead of keeping them for the default minute.
    staleTime: 0,
  })
}
