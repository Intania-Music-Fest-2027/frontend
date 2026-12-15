import { Skeleton } from '@/components/ui/skeleton'

import { AdminCard } from './admin-card'

export function AdminPortalSkeleton() {
  return (
    <div className="flex flex-col gap-10" aria-busy="true" aria-label="กำลังโหลด">
      <div className="flex items-center gap-4">
        <Skeleton className="size-13 shrink-0 rounded-none bg-bg-base/70 shadow-[4px_4px_0_var(--color-brand-red-dark)]" />
      </div>

      <AdminCard contentClassName="flex flex-col gap-6 px-5 pt-6 pb-8 sm:px-6">
        <Skeleton className="h-9 w-44 rounded-none bg-surface-pink" />

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-20 rounded-none bg-surface-pink" />
            <span className="h-[2px] flex-1 bg-bg-base/20" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-36 rounded-none bg-surface-pink" />
            <Skeleton className="h-36 rounded-none bg-surface-pink" />
          </div>
        </div>
      </AdminCard>
    </div>
  )
}
