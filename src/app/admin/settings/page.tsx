import type { Metadata } from 'next'

import { AdminGuard } from '@/components/authorization/admin-guard'
import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import { AdminSettingsView } from '@/features/admin/settings/components/admin-settings-view'

import AdminSettingsLoading from './loading'

export const metadata: Metadata = {
  title: 'Admin Settings',
}

export default function AdminSettingsPage() {
  return (
    <AdminGuard fallback={<AdminSettingsLoading />}>
      <div className="flex flex-col gap-8">
        <AdminPageHeader
          backHref="/admin"
          backLabel="กลับไปหน้า Admin Portal"
          title="ตั้งค่าระบบ"
          tag="SETTINGS"
        />

        <AdminSettingsView />
      </div>
    </AdminGuard>
  )
}
