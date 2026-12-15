import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import type { Metadata } from 'next'
import { io } from 'next/cache'
import { Suspense } from 'react'

import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import {
  AdminDashboardSkeleton,
  AdminDashboardView,
} from '@/features/admin/dashboard/components/admin-dashboard-view'
import { adminDashboardQueryOptions } from '@/services/hooks/use-admin'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
}

async function AdminDashboardContent() {
  await io()
  const queryClient = new QueryClient()
  await queryClient.query(adminDashboardQueryOptions).catch(() => {})

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AdminDashboardView />
    </HydrationBoundary>
  )
}

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <AdminPageHeader
        backHref="/admin"
        backLabel="กลับไปหน้า Admin Portal"
        title="Admin Dashboard"
      />

      <Suspense fallback={<AdminDashboardSkeleton />}>
        <AdminDashboardContent />
      </Suspense>
    </div>
  )
}
