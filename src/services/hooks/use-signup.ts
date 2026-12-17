import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getSignupPrefill, signup } from '@/services/api/signup'
import { meQueryOptions } from '@/services/hooks/use-me'

export function useSignupPrefill() {
  return useQuery({
    queryKey: ['signup', 'prefill'],
    queryFn: getSignupPrefill,
    retry: false,
    staleTime: Infinity,
  })
}

export function useSignup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: signup,
    onSuccess: () => {
      // Drop the cached "signed out" answer so the home page asks again.
      queryClient.removeQueries({ queryKey: meQueryOptions.queryKey })
    },
  })
}
