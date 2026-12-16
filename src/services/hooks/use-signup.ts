import { useMutation, useQuery } from '@tanstack/react-query'

import { getSignupPrefill, signup } from '@/services/api/signup'

export function useSignupPrefill() {
  return useQuery({
    queryKey: ['signup', 'prefill'],
    queryFn: getSignupPrefill,
    retry: false,
    staleTime: Infinity,
  })
}

export function useSignup() {
  return useMutation({ mutationFn: signup })
}
