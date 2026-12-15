import { Suspense } from 'react'

import { AdminGuard } from '@/components/authorization/admin-guard'
import { AdminPortalSkeleton } from '@/features/admin/components/admin-portal-skeleton'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[linear-gradient(to_bottom,var(--color-brand-red-dark),var(--color-primary))] font-card">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pt-10 pb-12 sm:pt-14">
        <Suspense fallback={<AdminPortalSkeleton />}>
          <AdminGuard>{children}</AdminGuard>
        </Suspense>
      </main>
    </div>
  )
}
