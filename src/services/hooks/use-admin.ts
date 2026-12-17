import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getAdminDashboard } from '@/services/api/admin/dashboard'
import { getAdminInviterRank } from '@/services/api/admin/invite'
import { getAdminSettings, getSettings, updateAdminSettings } from '@/services/api/admin/settings'
import type { InviterRankParams } from '@/types/admin/invite'

// === Admin dashboard === //

export const adminDashboardQueryOptions = queryOptions({
  queryKey: ['admin-dashboard'],
  queryFn: getAdminDashboard,
  retry: false,
})

export const useAdminDashboard = () => {
  return useQuery(adminDashboardQueryOptions)
}

// === Admin settings === //

export const settingsQueryOptions = queryOptions({
  queryKey: ['settings'],
  queryFn: getSettings,
  retry: false,
  staleTime: 5_000,
})

export const useSettings = () => {
  return useQuery(settingsQueryOptions)
}

export const adminSettingsQueryOptions = queryOptions({
  queryKey: ['admin-settings'],
  queryFn: getAdminSettings,
  retry: false,
})

export const useAdminSettings = () => {
  return useQuery(adminSettingsQueryOptions)
}

export const useUpdateAdminSettings = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateAdminSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(adminSettingsQueryOptions.queryKey, data)
      queryClient.invalidateQueries({ queryKey: settingsQueryOptions.queryKey })
    },
  })
}

// === Admin invite rank === //

export const adminInviterRankQueryOptions = (params?: InviterRankParams) =>
  queryOptions({
    queryKey: ['admin-invite-rank', { limit: params?.limit, offset: params?.offset }] as const,
    queryFn: () => getAdminInviterRank(params),
    retry: false,
  })

export const useAdminInviterRank = (params?: InviterRankParams) => {
  return useQuery(adminInviterRankQueryOptions(params))
}
