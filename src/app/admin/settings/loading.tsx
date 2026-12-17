import { AdminHeaderSkeleton } from '@/features/admin/components/admin-portal-skeleton'
import { AdminSettingsSkeleton } from '@/features/admin/settings/components/admin-settings-view'

export default function AdminSettingsLoading() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="กำลังโหลด">
      <AdminHeaderSkeleton />
      <AdminSettingsSkeleton />
    </div>
  )
}
