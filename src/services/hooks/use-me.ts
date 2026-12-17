import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getSession, updateMe } from '@/services/api/me'

export const meQueryOptions = queryOptions({
  queryKey: ['me'],
  queryFn: getSession,
  retry: false,
})

export function useMe() {
  return useQuery(meQueryOptions)
}

export function useUpdateMe() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateMe,
    onSuccess: (data) => {
      queryClient.setQueryData(meQueryOptions.queryKey, data)
    },
  })
}
