import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getAdminDashboard } from '@/services/api/admin/dashboard'
import { getAdminSettings, getSettings, updateAdminSettings } from '@/services/api/admin/settings'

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
