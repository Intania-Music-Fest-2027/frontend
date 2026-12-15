import { useMutation, useQueryClient } from '@tanstack/react-query'

import { logout } from '@/services/api/auth'

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.removeQueries()
    },
  })
}
