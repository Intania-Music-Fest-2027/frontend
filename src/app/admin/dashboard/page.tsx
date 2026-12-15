import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import type { Metadata } from 'next'
import { io } from 'next/cache'
import Image from 'next/image'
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
      <header className="flex items-center gap-4">
        <Link
          href="/admin"
          aria-label="กลับไปหน้า Admin Portal"
          className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)] transition-transform active:translate-x-0.5 active:translate-y-0.5"
        >
          <Image src="/icons/back.svg" alt="" width={24} height={24} />
        </Link>
        <h1 className="w-fit bg-bg-base px-4 py-2 text-xl font-semibold tracking-[-0.01em] text-white shadow-[4px_4px_0_var(--color-brand-red-dark)] sm:text-2xl">
          Admin Dashboard
        </h1>
      </header>

      <Suspense fallback={<AdminDashboardSkeleton />}>
        <AdminDashboardContent />
      </Suspense>
    </div>
  )
}
