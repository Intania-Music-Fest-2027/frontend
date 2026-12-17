import { AdminHeaderSkeleton } from '@/features/admin/components/admin-portal-skeleton'
import { AdminDashboardSkeleton } from '@/features/admin/dashboard/components/admin-dashboard-view'

export default function AdminDashboardLoading() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="กำลังโหลด">
      <AdminHeaderSkeleton />
      <AdminDashboardSkeleton />
    </div>
  )
}
