import { queryOptions, useQuery } from '@tanstack/react-query'

import { getAdminDashboard } from '@/services/api/admin/dashboard'

export const adminDashboardQueryOptions = queryOptions({
  queryKey: ['admin-dashboard'],
  queryFn: getAdminDashboard,
  retry: false,
})

export const useAdminDashboard = () => {
  return useQuery(adminDashboardQueryOptions)
}
