import type { Metadata } from 'next'

import { AdminGuard } from '@/components/authorization/admin-guard'
import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import { AdminPointSettingsView } from '@/features/admin/point-settings/components/admin-point-settings-view'

import AdminPointSettingsLoading from './loading'

export const metadata: Metadata = {
  title: 'Admin Point Settings',
}

export default function AdminPointSettingsPage() {
  return (
    <AdminGuard fallback={<AdminPointSettingsLoading />}>
      <div className="flex flex-col gap-8">
        <AdminPageHeader
          backHref="/admin"
          backLabel="กลับไปหน้า Admin Portal"
          title="ตั้งค่า Point"
          tag="INVITE CODE"
        />

        <AdminPointSettingsView />
      </div>
    </AdminGuard>
  )
}
