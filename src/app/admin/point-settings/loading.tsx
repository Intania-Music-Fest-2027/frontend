import { AdminHeaderSkeleton } from '@/features/admin/components/admin-portal-skeleton'
import { AdminPointSettingsSkeleton } from '@/features/admin/point-settings/components/admin-point-settings-view'

export default function AdminPointSettingsLoading() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="กำลังโหลด">
      <AdminHeaderSkeleton />
      <AdminPointSettingsSkeleton />
    </div>
  )
}
