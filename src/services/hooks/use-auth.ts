import { useMutation, useQueryClient } from '@tanstack/react-query'

import { logout } from '@/services/api/auth'
import { meQueryOptions } from '@/services/hooks/use-me'

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      // Cancel a refetch in flight so it cannot bring the old profile back.
      await queryClient.cancelQueries({ queryKey: meQueryOptions.queryKey })
      // Set ['me'] to null, not remove it, so mounted observers see "signed out".
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== meQueryOptions.queryKey[0],
      })
      queryClient.setQueryData(meQueryOptions.queryKey, null)
    },
  })
}
