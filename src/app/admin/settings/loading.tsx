import { Skeleton } from '@/components/ui/skeleton'
import { AdminSettingsSkeleton } from '@/features/admin/settings/components/admin-settings-view'

export default function AdminSettingsLoading() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="กำลังโหลด">
      <div className="flex items-center gap-4">
        <Skeleton className="size-13 shrink-0 rounded-none bg-bg-base/70 shadow-[4px_4px_0_var(--color-brand-red-dark)]" />
        <Skeleton className="h-9 w-48 rounded-none bg-white/25" />
      </div>
      <AdminSettingsSkeleton />
    </div>
  )
}
