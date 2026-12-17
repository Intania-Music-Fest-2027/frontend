import { Skeleton } from '@/components/ui/skeleton'

import { AdminCard } from './admin-card'

export function AdminHeaderSkeleton({ hasTag = true }: { hasTag?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b-2 border-bg-base pb-4">
      <div className="flex items-center gap-4 sm:gap-6">
        <Skeleton className="size-13 shrink-0 rounded-none bg-bg-base/70 shadow-[4px_4px_0_var(--color-brand-red-dark)]" />
        <Skeleton className="h-9 w-44 rounded-none bg-white/25" />
      </div>
      {hasTag ? (
        <Skeleton className="hidden h-11 w-28 rounded-none bg-bg-base/70 min-[420px]:block" />
      ) : null}
    </div>
  )
}

export function AdminPortalSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="กำลังโหลด">
      <AdminHeaderSkeleton />

      <div className="flex flex-col gap-4">
        <Skeleton className="h-6 w-28 rounded-none bg-white/25" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AdminCard contentClassName="p-0">
            <div className="p-5">
              <Skeleton className="h-24 w-full rounded-none bg-surface-pink" />
            </div>
            <div className="h-12 bg-bg-base" />
          </AdminCard>
          <AdminCard contentClassName="p-0">
            <div className="p-5">
              <Skeleton className="h-24 w-full rounded-none bg-surface-pink" />
            </div>
            <div className="h-12 bg-bg-base" />
          </AdminCard>
          <AdminCard contentClassName="p-0">
            <div className="p-5">
              <Skeleton className="h-24 w-full rounded-none bg-surface-pink" />
            </div>
            <div className="h-12 bg-bg-base" />
          </AdminCard>
        </div>
      </div>
    </div>
  )
}
