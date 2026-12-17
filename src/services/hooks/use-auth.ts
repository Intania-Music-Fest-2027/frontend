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
      // Remove every query except ['me'] itself, which is set to null so mounted observers see
      // "signed out". Other ['me', ...] keys hold the old user's data and must go.
      queryClient.removeQueries({
        predicate: (query) =>
          query.queryKey.length !== 1 || query.queryKey[0] !== meQueryOptions.queryKey[0],
      })
      queryClient.setQueryData(meQueryOptions.queryKey, null)
    },
  })
}
