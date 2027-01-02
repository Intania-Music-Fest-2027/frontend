import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { applyInvite, getMyInvite } from '@/services/api/invite'

const myInviteKey = ['me', 'invite'] as const

export function useMyInvite() {
  return useQuery({
    queryKey: myInviteKey,
    queryFn: getMyInvite,
    retry: false,
  })
}

export function useApplyInvite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: applyInvite,
    // ALREADY_INVITED also means the cached summary is out of date, so refetch after any outcome.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: myInviteKey })
      void queryClient.invalidateQueries({ queryKey: ['me', 'points'] })
    },
  })
}
