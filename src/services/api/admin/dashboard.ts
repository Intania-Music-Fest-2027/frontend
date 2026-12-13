import { api } from '@/lib/api-client'
import { DashboardOutputBody } from '@/types/admin/dashboard'

export const getAdminDashboard = (): Promise<DashboardOutputBody> => {
  return api.get('/v1/admin/dashboard')
}
