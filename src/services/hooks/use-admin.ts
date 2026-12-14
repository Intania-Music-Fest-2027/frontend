import { useQuery } from '@tanstack/react-query'
import { getAdminDashboard } from '../api/admin/dashboard'

export const useAdminDashboard = () => {
  return useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: getAdminDashboard,
    retry: false,
  })
}
