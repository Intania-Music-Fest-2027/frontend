import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'

import {
  AdminDashboardSkeleton,
  AdminDashboardView,
} from '@/features/admin/dashboard/components/admin-dashboard-view'
import { adminDashboardQueryOptions } from '@/services/hooks/use-admin'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
}

async function AdminDashboardContent() {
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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin"
          className="inline-flex w-fit items-center gap-1 text-sm font-medium text-red-200 transition-colors hover:text-white"
        >
          <ChevronLeft className="size-4" />
          กลับไปหน้า Admin Portal
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white">Admin Dashboard</h1>
      </div>
      <Suspense fallback={<AdminDashboardSkeleton />}>
        <AdminDashboardContent />
      </Suspense>
    </div>
  )
}
