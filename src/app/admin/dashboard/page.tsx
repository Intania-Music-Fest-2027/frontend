import type { Metadata } from 'next'

import { AdminGuard } from '@/components/authorization/admin-guard'
import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import { AdminDashboardView } from '@/features/admin/dashboard/components/admin-dashboard-view'

import AdminDashboardLoading from './loading'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
}

export default function AdminDashboardPage() {
  return (
    <AdminGuard fallback={<AdminDashboardLoading />}>
      <div className="flex flex-col gap-8">
        <AdminPageHeader
          backHref="/admin"
          backLabel="กลับไปหน้า Admin Portal"
          title="แดชบอร์ด"
          tag="DASHBOARD"
        />

        <AdminDashboardView />
      </div>
    </AdminGuard>
  )
}
