import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import {
  AdminSettingsSkeleton,
  AdminSettingsView,
} from '@/features/admin/settings/components/admin-settings-view'
import { requireAdmin } from '@/lib/authorization'
import { adminSettingsQueryOptions } from '@/services/hooks/use-admin'

export const metadata: Metadata = {
  title: 'Admin Settings',
}

async function AdminSettingsContent() {
  const queryClient = new QueryClient()
  await queryClient.query(adminSettingsQueryOptions).catch(() => {})

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AdminSettingsView />
    </HydrationBoundary>
  )
}

export default async function AdminSettingsPage() {
  await requireAdmin()

  return (
    <div className="flex flex-col gap-8">
      <AdminPageHeader backHref="/admin" backLabel="กลับไปหน้า Admin Portal" title="Admin Settings" />

      <Suspense fallback={<AdminSettingsSkeleton />}>
        <AdminSettingsContent />
      </Suspense>
    </div>
  )
}
